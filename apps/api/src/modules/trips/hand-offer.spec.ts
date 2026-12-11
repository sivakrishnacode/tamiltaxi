import { handOfferCheck, type HandOfferFacts, servesTrip } from './hand-offer.js';

const FREE: HandOfferFacts = {
  status: 'APPROVED',
  isBlocked: false,
  isPaused: false,
  isOwnAccount: false,
  notWomanForWomenOnly: false,
  servesTrip: true,
  isOnline: true,
  isBusy: false,
  hasOffer: false,
  declined: false,
  excluded: false,
  openOffers: 0,
  maxOpenOffers: 3,
};

const check = (f: Partial<HandOfferFacts>) => handOfferCheck({ ...FREE, ...f });

describe('handOfferCheck', () => {
  it('offers a free, online, approved driver', () => {
    expect(check({})).toEqual({ state: 'FREE', canOffer: true, reason: null, isConflict: false });
  });

  it('still offers a driver who declined earlier (staff phoned them)', () => {
    expect(check({ declined: true })).toMatchObject({ state: 'DECLINED', canOffer: true });
  });

  it('refuses who the driver is with 400s', () => {
    expect(check({ status: 'ON_HOLD' })).toMatchObject({ canOffer: false, reason: 'This driver is on hold, not approved', isConflict: false });
    expect(check({ isBlocked: true })).toMatchObject({ canOffer: false, reason: "This driver's account is blocked", isConflict: false });
    expect(check({ isPaused: true })).toMatchObject({ canOffer: false, reason: 'This driver is paused for too many cancellations', isConflict: false });
    expect(check({ isOwnAccount: true })).toMatchObject({ canOffer: false, reason: "This is the rider's own driver account", isConflict: false });
    expect(check({ notWomanForWomenOnly: true })).toMatchObject({ canOffer: false, reason: 'This ride is for women drivers only', isConflict: false });
    expect(check({ servesTrip: false })).toMatchObject({ canOffer: false, reason: "This driver's vehicle can't take this trip", isConflict: false });
  });

  it('refuses what the driver is doing now with 409s, each with its state', () => {
    expect(check({ excluded: true, declined: true })).toMatchObject({ state: 'EXCLUDED', canOffer: false, isConflict: true });
    expect(check({ hasOffer: true, openOffers: 1 })).toMatchObject({ state: 'OFFERED', canOffer: false, reason: 'This driver already has this request', isConflict: true });
    expect(check({ isBusy: true })).toMatchObject({ state: 'ON_TRIP', canOffer: false, reason: 'This driver is on another trip', isConflict: true });
    expect(check({ isOnline: false })).toMatchObject({ state: 'OFFLINE', canOffer: false, reason: 'This driver is offline: ask them to go online first', isConflict: true });
    expect(check({ openOffers: 3 })).toMatchObject({ state: 'FREE', canOffer: false, reason: 'This driver already has 3 requests open', isConflict: true });
    expect(check({ openOffers: 1, maxOpenOffers: 1 })).toMatchObject({ reason: 'This driver already has a request open' });
  });

  it('shows a driver on a trip as on a trip even when the app has stopped or they declined', () => {
    expect(check({ isBusy: true, isOnline: false, declined: true }).state).toBe('ON_TRIP');
  });

  it('names who the driver is before what they are doing', () => {
    expect(check({ status: 'REJECTED', isOnline: false, isBusy: true })).toMatchObject({ state: 'ON_TRIP', reason: 'This driver is rejected, not approved', isConflict: false });
  });
});

describe('servesTrip', () => {
  it('follows vehicle-match: scooters take Bike rides, bikes take goods-bike parcels, cabs only their own tier', () => {
    expect(servesTrip('SCOOTY', 'BIKE', [])).toBe(true);
    expect(servesTrip('BIKE', 'SCOOTY', [])).toBe(false);
    expect(servesTrip('BIKE', 'GOODS_BIKE', [])).toBe(true);
    expect(servesTrip('SEDAN', 'CAB', [])).toBe(false);
  });

  it('takes the vehicles the rider added ("Book any")', () => {
    expect(servesTrip('AUTO', 'CAB', ['AUTO'])).toBe(true);
    expect(servesTrip('AUTO', 'CAB', ['SEDAN'])).toBe(false);
  });
});
