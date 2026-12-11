// End-to-end dispatch log ("Who got this ride") and offering a ride by hand, on the admin trip page. Same set-up as
// app.e2e-spec.ts; the e2e config runs the files one after another.
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';

import { AppModule } from '../src/app.module.js';
import { PrismaService } from '../src/core/prisma/prisma.service.js';
import { RedisService } from '../src/core/redis/redis.service.js';
import { SettingsService } from '../src/modules/settings/settings.service.js';
import { ADMIN_PHONE, ownerLogin, panelLogin } from './admin-auth.js';

const GANDHIPURAM = { lat: 11.0183, lng: 76.9725, placeId: 'gandhipuram', name: 'Gandhipuram Central Bus Stand' };
const BROOKEFIELDS = { lat: 11.009, lng: 76.96, placeId: 'brookefields', name: 'Brookefields Mall' };
/** A stored photo so drivers approved directly in the database may go online (as app.e2e-spec.ts). */
const E2E_PHOTO = '00000000-0000-4000-8000-00000000e2e0.jpg';

type Auth = { Authorization: string };
interface OfferRow {
  driver: { id: string; name: string | null; plate: string; vehicleKind: string };
  byAdmin: { id: string } | null;
  outcome: string | null;
  pickupKm: number | null;
  answerSeconds: number | null;
}
interface NearbyRow {
  id: string;
  state: string;
  canOffer: boolean;
  reason: string | null;
  distanceKm: number;
}

function phone(): string {
  return `9${String(Math.floor(Math.random() * 1e9)).padStart(9, '0')}`;
}

function randomPlate(): string {
  const letters = () => String.fromCharCode(65 + Math.floor(Math.random() * 26));
  return `TN ${10 + Math.floor(Math.random() * 90)} ${letters()}${letters()}${letters()} ${Math.floor(1000 + Math.random() * 8999)}`;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

describe('Tamil Taxi dispatch log and hand offers (e2e)', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let redis: RedisService;
  let settings: SettingsService;
  let http: ReturnType<typeof request>;

  beforeAll(async () => {
    process.env.OTP_DEV_MODE = 'true';
    process.env.ADMIN_PHONES = ADMIN_PHONE;
    process.env.GOOGLE_MAPS_API_KEY = '';
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('v1', { exclude: ['health', 'health/ready'] });
    await app.init();
    prisma = app.get(PrismaService);
    redis = app.get(RedisService);
    settings = app.get(SettingsService);
    const keys = [
      ...(await redis.keys('otp:*')),
      ...(await redis.keys('rl:*')),
      ...(await redis.keys('h3:*')),
      ...(await redis.keys('driver:*')),
      ...(await redis.keys('dispatch:*')),
      ...(await redis.keys('jobs:*')),
    ];
    if (keys.length) await redis.del(...keys);
    http = request(app.getHttpServer());
  });

  afterAll(async () => {
    await app.close();
  });

  async function login(): Promise<Auth> {
    const p = phone();
    await http.post('/v1/auth/otp').send({ phone: p }).expect(200);
    const res = await http.post('/v1/auth/verify').send({ phone: p, code: '123456' }).expect(200);
    return { Authorization: `Bearer ${res.body.accessToken as string}` };
  }

  let owner: Auth | null = null;
  async function adminAuth(): Promise<Auth> {
    owner ??= await ownerLogin(http, prisma);
    return owner;
  }

  /** An approved driver of [vehicleKind], online at [at]. */
  async function onlineDriver(vehicleKind: string, at: { lat: number; lng: number }): Promise<{ auth: Auth; id: string }> {
    const user = await login();
    const reg = await http
      .post('/v1/drivers')
      .set(user)
      .send({ name: 'Log Driver', workType: 'RIDES', vehicleKind, vehicleModel: 'Test', vehicleColor: 'White', plate: randomPlate(), upiId: 'test@okaxis' })
      .expect(201);
    await prisma.driver.update({ where: { id: reg.body.driver.id }, data: { status: 'APPROVED', photoFile: E2E_PHOTO } });
    const auth = { Authorization: `Bearer ${reg.body.accessToken as string}` };
    await http.post('/v1/drivers/me/online').set(auth).send(at).expect(200);
    return { auth, id: reg.body.driver.id as string };
  }

  /** Trip ids the driver has open requests for. */
  async function openFor(driver: Auth): Promise<string[]> {
    return (await http.get('/v1/trips/offers').set(driver).expect(200)).body.map((o: { trip: { id: string } }) => o.trip.id);
  }

  /** Waits (matching runs in ~2 s batches) until [check] holds. */
  async function until(check: () => Promise<boolean>, tries = 60): Promise<void> {
    for (let i = 0; i < tries; i++) {
      if (await check()) return;
      await sleep(250);
    }
    throw new Error('timed out waiting');
  }

  // The admin token is fetched before each request is made: supertest starts its server when the request is created.
  const dispatchLog = async (tripId: string) => {
    const auth = await adminAuth();
    return (await http.get(`/v1/admin/trips/${tripId}/dispatch`).set(auth).expect(200)).body;
  };
  const nearby = async (tripId: string): Promise<NearbyRow[]> => {
    const auth = await adminAuth();
    return (await http.get(`/v1/admin/trips/${tripId}/nearby-drivers`).set(auth).expect(200)).body;
  };
  const offerByHand = async (tripId: string, driverId: string) => {
    const auth = await adminAuth();
    return http.post(`/v1/admin/trips/${tripId}/offer`).set(auth).send({ driverId });
  };

  it('logs every offer of a booking: a decline is DECLINED, the accept ACCEPTED and the offer still open CLOSED', async () => {
    // Arrange: three cabs at the pickup see the request at once (offerFanOut 3).
    const near = { lat: 11.0185, lng: 76.9727 };
    const [a, b, c] = [await onlineDriver('CAB', near), await onlineDriver('CAB', near), await onlineDriver('CAB', near)];
    const pax = await login();
    const trip = (await http.post('/v1/trips').set(pax).send({ kind: 'RIDE', vehicleKind: 'CAB', pickup: GANDHIPURAM, drop: BROOKEFIELDS }).expect(201)).body;
    await until(async () => {
      for (const d of [a, b, c]) if (!(await openFor(d.auth)).includes(trip.id)) return false;
      return true;
    });

    // Act
    await http.post(`/v1/trips/${trip.id}/decline`).set(a.auth).expect(204);
    await http.post(`/v1/trips/${trip.id}/accept`).set(b.auth).expect(200);

    // Assert
    const log = await dispatchLog(trip.id);
    const byDriver = new Map((log.offers as OfferRow[]).map((o) => [o.driver.id, o]));
    expect(log.offers).toHaveLength(3);
    expect(byDriver.get(a.id)).toMatchObject({ outcome: 'DECLINED', byAdmin: null, driver: { name: 'Log Driver', vehicleKind: 'CAB' } });
    expect(byDriver.get(b.id)).toMatchObject({ outcome: 'ACCEPTED', byAdmin: null });
    expect(byDriver.get(c.id)).toMatchObject({ outcome: 'CLOSED' });
    expect(byDriver.get(a.id)!.pickupKm).toBeLessThan(1);
    expect(byDriver.get(b.id)!.answerSeconds).toBeGreaterThanOrEqual(0);
    // The radius starts at 5 km and widens from the booking on.
    expect(log.searches[0]).toMatchObject({ inRange: 3, eligible: 3, repeats: 1 });
    expect(log.searches[0].radiusKm).toBeGreaterThanOrEqual(5);
    expect(log.searches[0].radiusKm).toBeLessThan(6);
    expect(log.summary).toMatchObject({ offersSent: 3, searchRounds: 1, byOutcome: { ACCEPTED: 1, DECLINED: 1, CLOSED: 1, OPEN: 0 } });
    expect(log.summary.acceptedAt).not.toBeNull();
    expect(log.summary.waitSeconds).toBeLessThan(30);
    // The search is over: its fold marker is gone.
    expect(await redis.exists(`dispatch:${trip.id}:searchlog`)).toBe(0);

    await http.post(`/v1/trips/${trip.id}/cancel`).set(pax).send({}).expect(200);
    for (const d of [a, b, c]) await http.post('/v1/drivers/me/offline').set(d.auth).expect(200);
  }, 30_000);

  it('a search that finds nobody records its rounds, identical ones folded into one row', async () => {
    // The radius is the maximum at once, so every round looks the same; no SUV is online.
    await settings.update({ searchExpandSeconds: 0 });
    try {
      const pax = await login();
      const trip = (await http.post('/v1/trips').set(pax).send({ kind: 'RIDE', vehicleKind: 'SUV', pickup: GANDHIPURAM, drop: BROOKEFIELDS }).expect(201)).body;
      await until(async () => ((await prisma.tripSearch.findFirst({ where: { tripId: trip.id } }))?.repeats ?? 0) >= 2, 80);

      const rows = await prisma.tripSearch.findMany({ where: { tripId: trip.id } });
      expect(rows).toHaveLength(1);
      expect(rows[0]).toMatchObject({ radiusKm: 15, inRange: 0, eligible: 0 });
      expect(rows[0].lastAt.getTime()).toBeGreaterThan(rows[0].at.getTime());
      const log = await dispatchLog(trip.id);
      expect(log.offers).toEqual([]);
      expect(log.summary).toMatchObject({ acceptedAt: null, offersSent: 0 });
      expect(log.summary.searchRounds).toBeGreaterThanOrEqual(2);
      await http.post(`/v1/trips/${trip.id}/cancel`).set(pax).send({}).expect(200);
    } finally {
      await settings.update({ searchExpandSeconds: 45 });
    }
  }, 30_000);

  it('a driver holding maxOpenOffers is logged as skipped once, however often the search runs', async () => {
    await settings.update({ maxOpenOffers: 1 });
    try {
      const bike = await onlineDriver('BIKE', { lat: 11.0185, lng: 76.9727 });
      const book = { kind: 'RIDE', vehicleKind: 'BIKE', pickup: GANDHIPURAM, drop: BROOKEFIELDS };
      const [paxA, paxB] = [await login(), await login()];
      const a = (await http.post('/v1/trips').set(paxA).send(book).expect(201)).body;
      const b = (await http.post('/v1/trips').set(paxB).send(book).expect(201)).body;
      let held = '';
      await until(async () => {
        held = (await openFor(bike.auth))[0] ?? '';
        return held !== '';
      });
      const other = held === a.id ? b.id : a.id;
      // Another search round of the other trip while the driver still holds the first one (well within offerSeconds).
      await until(async () => ((await prisma.tripSearch.aggregate({ where: { tripId: other }, _sum: { repeats: true } }))._sum.repeats ?? 0) >= 2, 48);

      const skips = await prisma.tripOffer.findMany({ where: { tripId: other, driverId: bike.id } });
      expect(skips.map((s) => s.outcome)).toEqual(['SKIPPED_FULL']);
      expect(skips[0]).toMatchObject({ pickupKm: null, answeredAt: null });
      const log = await dispatchLog(other);
      expect(log.summary).toMatchObject({ offersSent: 0, byOutcome: { SKIPPED_FULL: 1 } });

      await http.post(`/v1/trips/${a.id}/cancel`).set(paxA).send({}).expect(200);
      await http.post(`/v1/trips/${b.id}/cancel`).set(paxB).send({}).expect(200);
      // Cancelling closed the held one's open offer.
      expect((await prisma.tripOffer.findFirstOrThrow({ where: { tripId: held, driverId: bike.id } })).outcome).toBe('CLOSED');
      await http.post('/v1/drivers/me/offline').set(bike.auth).expect(200);
    } finally {
      await settings.update({ maxOpenOffers: 3 });
    }
  }, 40_000);

  it('staff see the drivers near the pickup and offer the ride by hand to one who declined; it reaches them and they accept', async () => {
    // Arrange: an auto at the pickup, an auto on another trip, an auto that went offline, and a cab (wrong vehicle).
    const pickup = { lat: 11.0004, lng: 77.028, name: 'Singanallur' };
    const asked = await onlineDriver('AUTO', { lat: 11.0005, lng: 77.0281 });
    const onTrip = await onlineDriver('AUTO', { lat: 11.003, lng: 77.028 });
    await redis.set(`driver:busy:${onTrip.id}`, 'another-trip', 'EX', 600);
    const away = await onlineDriver('AUTO', { lat: 11.006, lng: 77.028 });
    await http.post('/v1/drivers/me/offline').set(away.auth).expect(200);
    const cab = await onlineDriver('CAB', { lat: 11.0006, lng: 77.0282 });
    const pax = await login();
    const trip = (await http.post('/v1/trips').set(pax).send({ kind: 'RIDE', vehicleKind: 'AUTO', pickup, drop: BROOKEFIELDS }).expect(201)).body;
    await until(async () => (await openFor(asked.auth)).includes(trip.id));
    await http.post(`/v1/trips/${trip.id}/decline`).set(asked.auth).expect(204);

    // The list: nearest first, autos only, each with its state and whether it can be offered.
    const list = await nearby(trip.id);
    expect(list.map((d) => d.id)).toEqual([asked.id, onTrip.id, away.id]);
    expect(list[0]).toMatchObject({ state: 'DECLINED', canOffer: true, reason: null });
    expect(list[0].distanceKm).toBeLessThan(0.1);
    expect(list[1]).toMatchObject({ state: 'ON_TRIP', canOffer: false, reason: 'This driver is on another trip' });
    expect(list[2]).toMatchObject({ state: 'OFFLINE', canOffer: false, reason: 'This driver is offline: ask them to go online first' });

    // Refused: offline, on a trip, the wrong vehicle, nobody, no driver given.
    expect((await offerByHand(trip.id, away.id)).status).toBe(409);
    expect((await offerByHand(trip.id, onTrip.id)).status).toBe(409);
    expect((await offerByHand(trip.id, cab.id)).body).toMatchObject({ statusCode: 400, message: "This driver's vehicle can't take this trip" });
    expect((await offerByHand(trip.id, 'nobody')).status).toBe(404);
    const admin = await adminAuth();
    await http.post(`/v1/admin/trips/${trip.id}/offer`).set(admin).send({}).expect(400);

    // Act: offered by hand to the driver who declined (staff phoned them).
    const sent = await offerByHand(trip.id, asked.id);
    expect(sent.status).toBe(200);
    expect(sent.body).toEqual({ driverId: asked.id, expiresInSeconds: 15 });
    expect(await openFor(asked.auth)).toContain(trip.id);
    expect((await offerByHand(trip.id, asked.id)).body).toMatchObject({ statusCode: 409, message: 'This driver already has this request' });
    expect((await nearby(trip.id))[0]).toMatchObject({ id: asked.id, state: 'OFFERED', canOffer: false });
    // A decline of a hand offer carries on the search; asked again, they accept like any other request.
    await http.post(`/v1/trips/${trip.id}/decline`).set(asked.auth).expect(204);
    expect((await prisma.trip.findUniqueOrThrow({ where: { id: trip.id } })).status).toBe('SEARCHING');
    expect((await offerByHand(trip.id, asked.id)).status).toBe(200);
    const accepted = await http.post(`/v1/trips/${trip.id}/accept`).set(asked.auth).expect(200);
    expect(accepted.body).toMatchObject({ status: 'DRIVER_ASSIGNED', driverId: asked.id });

    // Assert: the log names who offered it by hand; the offer was audit logged.
    const ownerId = (await http.get('/v1/me').set(admin).expect(200)).body.id as string;
    const offers = (await dispatchLog(trip.id)).offers as OfferRow[];
    expect(offers.map((o) => [o.driver.id, o.outcome, o.byAdmin?.id ?? null])).toEqual([
      [asked.id, 'DECLINED', null],
      [asked.id, 'DECLINED', ownerId],
      [asked.id, 'ACCEPTED', ownerId],
    ]);
    const audit = await prisma.auditLog.findFirst({ where: { action: 'POST /v1/admin/trips/:id/offer', entityId: trip.id, actorId: ownerId } });
    expect(audit?.data).toMatchObject({ body: { driverId: asked.id } });
    // Taken: no more hand offers, and no list.
    expect((await offerByHand(trip.id, onTrip.id)).body).toMatchObject({ statusCode: 409, message: 'Only a trip that is searching for a driver can be offered' });
    expect(await nearby(trip.id)).toEqual([]);

    await http.post(`/v1/trips/${trip.id}/cancel`).set(pax).send({}).expect(200);
    await redis.del(`driver:busy:${onTrip.id}`);
    for (const d of [asked, onTrip, cab]) await http.post('/v1/drivers/me/offline').set(d.auth).expect(200);
  }, 40_000);

  it('a scheduled trip lists the drivers near its pickup but is not offered until its search starts', async () => {
    const pickup = { lat: 11.0252, lng: 77.0091, name: 'Hope College' };
    const sedan = await onlineDriver('SEDAN', { lat: 11.0255, lng: 77.0095 });
    const pax = await login();
    const later = new Date(Date.now() + 3 * 3_600_000).toISOString();
    const trip = (await http.post('/v1/trips').set(pax).send({ kind: 'RIDE', vehicleKind: 'SEDAN', pickup, rideMode: 'RENTAL', rentalPackageId: '4h', scheduledAt: later }).expect(201)).body;
    expect(trip.status).toBe('SCHEDULED');

    expect(await nearby(trip.id)).toEqual([expect.objectContaining({ id: sedan.id, state: 'FREE', canOffer: false, reason: 'Offers start when the search starts' })]);
    expect((await offerByHand(trip.id, sedan.id)).status).toBe(409);
    expect((await dispatchLog(trip.id)).summary).toMatchObject({ firstSearchAt: null, waitSeconds: null, searchRounds: 0 });
    const admin = await adminAuth();
    await http.get('/v1/admin/trips/nope/dispatch').set(admin).expect(404);

    await http.post(`/v1/trips/${trip.id}/cancel`).set(pax).send({}).expect(200);
    await http.post('/v1/drivers/me/offline').set(sedan.auth).expect(200);
  });

  it('a ride for women drivers only is never offered by hand to a man', async () => {
    // Arrange: a man right at the pickup, a woman a little further; the rider asks for women drivers only.
    const pickup = { lat: 11.0275, lng: 77.0267, name: 'Peelamedu' };
    const man = await onlineDriver('SEDAN', { lat: 11.0276, lng: 77.0268 });
    const woman = await onlineDriver('SEDAN', { lat: 11.0285, lng: 77.0275 });
    const womanUser = (await prisma.driver.findUniqueOrThrow({ where: { id: woman.id } })).userId;
    await prisma.user.update({ where: { id: womanUser }, data: { gender: 'FEMALE' } });
    const pax = await login();
    await http.patch('/v1/me').set(pax).send({ gender: 'FEMALE' }).expect(200);
    const trip = (await http.post('/v1/trips').set(pax).send({ kind: 'RIDE', vehicleKind: 'SEDAN', pickup, drop: BROOKEFIELDS, womenDriver: 'ONLY' }).expect(201)).body;
    await until(async () => (await openFor(woman.auth)).includes(trip.id));

    // Assert: the list says why not, and the offer is refused.
    const list = await nearby(trip.id);
    expect(list.find((d) => d.id === man.id)).toMatchObject({ state: 'FREE', canOffer: false, reason: 'This ride is for women drivers only' });
    expect(list.find((d) => d.id === woman.id)).toMatchObject({ state: 'OFFERED', canOffer: false });
    expect((await offerByHand(trip.id, man.id)).body).toMatchObject({ statusCode: 400, message: 'This ride is for women drivers only' });
    expect(await openFor(man.auth)).not.toContain(trip.id);

    await http.post(`/v1/trips/${trip.id}/cancel`).set(pax).send({}).expect(200);
    for (const d of [man, woman]) await http.post('/v1/drivers/me/offline').set(d.auth).expect(200);
  }, 30_000);

  it('staff who may only view trips see the log but not the drivers near the pickup, and cannot offer a ride', async () => {
    const owner = await adminAuth();
    const tag = Date.now();
    const staffWith = async (key: string, permissions: string[]) => {
      const role = (await http.post('/v1/admin/team/roles').set(owner).send({ name: `${key} ${tag}`, permissions }).expect(201)).body as { id: string };
      const email = `${key}-${tag}@example.com`;
      await http.post('/v1/admin/team/staff').set(owner).send({ phone: phone(), name: 'Viewer', email, password: 'viewer first pw', level: 'SUPPORT', roleId: role.id }).expect(201);
      return panelLogin(http, email, 'viewer first pw');
    };
    const tripsOnly = await staffWith('trip-viewer', ['trips.view']);
    const withDrivers = await staffWith('trip-driver-viewer', ['trips.view', 'drivers.view']);
    const pax = await login();
    const trip = (await http.post('/v1/trips').set(pax).send({ kind: 'RIDE', vehicleKind: 'SUV', pickup: GANDHIPURAM, drop: BROOKEFIELDS }).expect(201)).body;

    await http.get(`/v1/admin/trips/${trip.id}/dispatch`).set(tripsOnly).expect(200);
    // The list names drivers with their phones and where they were last seen: drivers.view.
    await http.get(`/v1/admin/trips/${trip.id}/nearby-drivers`).set(tripsOnly).expect(403);
    await http.get(`/v1/admin/trips/${trip.id}/nearby-drivers`).set(withDrivers).expect(200);
    await http.post(`/v1/admin/trips/${trip.id}/offer`).set(tripsOnly).send({ driverId: 'anyone' }).expect(403);
    await http.post(`/v1/admin/trips/${trip.id}/offer`).set(withDrivers).send({ driverId: 'anyone' }).expect(403);
    // Riders and drivers can't see any of it.
    await http.get(`/v1/admin/trips/${trip.id}/dispatch`).set(pax).expect(403);

    await http.post(`/v1/trips/${trip.id}/cancel`).set(pax).send({}).expect(200);
  });
});
