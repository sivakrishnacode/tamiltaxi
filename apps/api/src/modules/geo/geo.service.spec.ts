import type { PrismaService } from '../../core/prisma/prisma.service.js';
import type { SettingsService } from '../settings/settings.service.js';
import type { DemandService } from './demand.service.js';
import { GeoService } from './geo.service.js';
import { cellAt, cellsForCircle } from './h3.util.js';

const POINT = { lat: 11.0183, lng: 76.9725 };

/** [GeoService] over these City rows (only the fields locate reads). */
function geo(
  rows: { id: string; name?: string; isActive: boolean; serviceCells: string[]; centerLat?: number; centerLng?: number; zones?: unknown[] }[],
): GeoService {
  const prisma = {
    city: {
      findMany: async () => rows.filter((r) => r.isActive).map((r) => ({ ...r, h3Resolution: 8, zones: r.zones ?? [], fareRules: [], modePricing: null })),
      count: async () => rows.length,
    },
  } as unknown as PrismaService;
  const settings = { all: async () => ({ currentMultiplier: 1, maxMultiplier: 1.5 }) } as unknown as SettingsService;
  const demand = { surgeAt: async () => 1 } as unknown as DemandService;
  return new GeoService(prisma, settings, demand);
}

describe('GeoService.activeCities (GET /cities)', () => {
  it('asks for the cities oldest first: the apps start a map at the first one, so it must not change by chance', async () => {
    let args: unknown;
    const prisma = {
      city: {
        findMany: async (a: unknown) => {
          args = a;
          return [];
        },
        count: async () => 0,
      },
    } as unknown as PrismaService;
    await new GeoService(prisma, {} as SettingsService, {} as DemandService).activeCities();
    expect(args).toMatchObject({ orderBy: [{ createdAt: 'asc' }, { id: 'asc' }] });
  });
});

describe('GeoService.locate', () => {
  const cell = cellAt(POINT.lat, POINT.lng, 8);

  it('serves everywhere only while there is no City row at all (a fresh install)', async () => {
    expect((await geo([]).locate(POINT)).isServiceable).toBe(true);
  });

  it('serves nothing when cities exist but none is active', async () => {
    expect(await geo([{ id: 'c1', isActive: false, serviceCells: [cell] }]).locate(POINT)).toMatchObject({ cityId: null, isServiceable: false });
  });

  it("serves an active city's cells only", async () => {
    const g = geo([{ id: 'c1', isActive: true, serviceCells: [cell] }, { id: 'c2', isActive: false, serviceCells: [] }]);
    expect(await g.locate(POINT)).toMatchObject({ cityId: 'c1', cell, isServiceable: true });
    expect((await g.locate({ lat: 13.08, lng: 80.27 })).isServiceable).toBe(false);
  });
});

describe('GeoService.isNearService (going online)', () => {
  const area = cellsForCircle({ ...POINT, radiusKm: 3, resolution: 8 });
  // ~0.009° of latitude per km.
  const north = (km: number) => ({ lat: POINT.lat + km / 111.32, lng: POINT.lng });

  it('inside the area and up to [km] beyond it; not further', async () => {
    const g = geo([{ id: 'c1', isActive: true, serviceCells: area }]);
    expect(await g.isNearService(POINT, 15)).toBe(true);
    expect(await g.isNearService(north(15), 15)).toBe(true);
    expect(await g.isNearService(north(20), 15)).toBe(false);
  });

  it('only active cities count; with no City row at all, everywhere is near', async () => {
    expect(await geo([{ id: 'c1', isActive: false, serviceCells: area }]).isNearService(POINT, 15)).toBe(false);
    expect(await geo([]).isNearService(north(500), 15)).toBe(true);
  });
});

describe('GeoService.serviceBounds (place search)', () => {
  const coimbatore = { lat: 11.0168, lng: 76.9558 };
  const chennai = { lat: 13.0827, lng: 80.2707 };
  const city = (id: string, c: { lat: number; lng: number }) => ({
    id,
    isActive: true,
    centerLat: c.lat,
    centerLng: c.lng,
    serviceCells: cellsForCircle({ ...c, radiusKm: 15, resolution: 8 }),
  });
  const g = geo([city('coimbatore', coimbatore), city('chennai', chennai)]);

  it("keeps a search to the city the point is in, not a box over the towns between", async () => {
    const cbe = (await g.serviceBounds(coimbatore))!;
    expect(cbe.high.lat).toBeLessThan(11.2);
    expect(cbe.high.lng).toBeLessThan(77.2);
    const mas = (await g.serviceBounds(chennai))!;
    expect(mas.low.lat).toBeGreaterThan(12.8);
    expect(mas.low.lng).toBeGreaterThan(80);
  });

  it('outside every city: the nearest one; no point at all: every city', async () => {
    // Salem: ~160 km from Coimbatore, ~280 km from Chennai.
    expect(await g.serviceBounds({ lat: 11.6643, lng: 78.146 })).toEqual(await g.serviceBounds(coimbatore));
    const all = (await g.serviceBounds())!;
    expect(all.low.lat).toBeLessThan(11);
    expect(all.high.lat).toBeGreaterThan(13.2);
  });
});

describe('GeoService.popularPlaces (Home, riders with no trips yet)', () => {
  const coimbatore = { lat: 11.0168, lng: 76.9558 };
  const zone = (id: string, kind: string, at: { lat: number; lng: number }, extra: Record<string, unknown> = {}) => ({
    id,
    name: id,
    kind,
    cells: [cellAt(at.lat, at.lng, 10)],
    days: [],
    startMinute: null,
    endMinute: null,
    startsAt: null,
    endsAt: null,
    ...extra,
  });
  const g = geo([
    {
      id: 'coimbatore',
      name: 'Coimbatore',
      isActive: true,
      centerLat: coimbatore.lat,
      centerLng: coimbatore.lng,
      serviceCells: cellsForCircle({ ...coimbatore, radiusKm: 15, resolution: 8 }),
      zones: [
        zone('Airport', 'PICKUP_POINT', { lat: 11.03, lng: 77.0434 }),
        zone('Here', 'PICKUP_POINT', POINT),
        zone('Junction', 'PICKUP_POINT', { lat: 10.996, lng: 76.966 }),
        zone('Busy area', 'DEMAND', { lat: 11.0, lng: 76.97 }),
        zone('Fair over', 'PICKUP_POINT', { lat: 11.01, lng: 76.97 }, { endsAt: new Date('2026-01-01') }),
      ],
    },
  ]);

  it("lists the city's live pickup points, nearest first, leaving out the one the rider is at", async () => {
    const res = await g.popularPlaces(POINT, 6);
    expect(res.city).toBe('Coimbatore');
    expect(res.places.map((p) => p.name)).toEqual(['Junction', 'Airport']);
    expect(res.places[0]).toMatchObject({ address: 'Coimbatore' });
    expect(res.places[0]!.lat).toBeCloseTo(10.996, 2);
    expect((await g.popularPlaces(POINT, 1)).places).toHaveLength(1);
  });

  it('outside every city: the nearest city; no cities: none', async () => {
    expect((await g.popularPlaces({ lat: 11.6643, lng: 78.146 }, 6)).city).toBe('Coimbatore');
    expect(await geo([]).popularPlaces(POINT, 6)).toEqual({ city: null, places: [] });
  });
});
