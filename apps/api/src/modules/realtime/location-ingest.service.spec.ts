import type { DriverState, DriverStateCache } from '../../core/driver-state/driver-state.cache.js';
import type { RedisService } from '../../core/redis/redis.service.js';
import type { DriverLocationService } from '../drivers/driver-location.service.js';
import type { DriversService } from '../drivers/drivers.service.js';
import { quietMarkKey } from '../drivers/quiet-drivers.js';
import type { SafetyMonitorService } from '../safety/safety-monitor.service.js';
import { LocationIngestService } from './location-ingest.service.js';
import type { TripEventsService } from './trip-events.service.js';
import type { TripTrackService } from './trip-track.service.js';

describe('LocationIngestService: a driver the quiet sweep took offline', () => {
  /** [isMarked]: `driver:quiet` is set; [canGoOnline]: goOnline succeeds. */
  function setup(options: { isMarked: boolean; canGoOnline?: boolean }) {
    let state: DriverState = { isOnline: false, vehicleKind: 'CAB' as DriverState['vehicleKind'], isBlocked: false };
    const marks = new Set(options.isMarked ? [quietMarkKey('d1')] : []);
    const wentOnline: { lat: number; lng: number }[] = [];
    const moved: number[] = [];
    const drivers = { get: async () => state } as unknown as DriverStateCache;
    const location = {
      lastFix: async () => null,
      activeTrip: async () => null,
      update: async (p: { lat: number }) => void moved.push(p.lat),
    } as unknown as DriverLocationService;
    const redis = { del: async (key: string) => (marks.delete(key) ? 1 : 0) } as unknown as RedisService;
    const accounts = {
      goOnline: async (p: { lat: number; lng: number }) => {
        if (options.canGoOnline === false) throw new Error('On hold');
        wentOnline.push({ lat: p.lat, lng: p.lng });
        state = { ...state, isOnline: true };
      },
    } as unknown as DriversService;
    const ingest = new LocationIngestService(drivers, location, {} as TripEventsService, {} as TripTrackService, {} as SafetyMonitorService, redis, accounts);
    return { ingest, wentOnline, moved, marks };
  }
  const fix = { lat: 13.07, lng: 80.26, ts: Date.now() };

  it('its app sending fixes again brings it back online, once', async () => {
    const { ingest, wentOnline, moved, marks } = setup({ isMarked: true });
    expect(await ingest.live('d1', fix)).toEqual({ accepted: 1, isLive: true });
    expect(wentOnline).toEqual([{ lat: 13.07, lng: 80.26 }]);
    expect(moved).toEqual([13.07]);
    expect(marks.size).toBe(0);
  });

  it('offline any other way (the driver, an admin): fixes are ignored', async () => {
    const { ingest, wentOnline } = setup({ isMarked: false });
    expect(await ingest.live('d1', fix)).toEqual({ accepted: 0, isLive: false });
    expect(wentOnline).toEqual([]);
  });

  it('stays offline when going online is refused now', async () => {
    const { ingest, marks } = setup({ isMarked: true, canGoOnline: false });
    expect(await ingest.live('d1', fix)).toEqual({ accepted: 0, isLive: false });
    expect(marks.size).toBe(0);
  });
});
