import type { JobsService } from '../../core/jobs/jobs.service.js';
import type { PrismaService } from '../../core/prisma/prisma.service.js';
import type { RedisService } from '../../core/redis/redis.service.js';
import { encodeLastLocation } from '../drivers/last-location.js';
import { QUIET_AFTER_MS, quietMarkKey } from '../drivers/quiet-drivers.js';
import type { DriverStatusSync } from './driver-status-sync.service.js';
import { QuietDriverSweep } from './quiet-driver-sweep.service.js';

describe('QuietDriverSweep', () => {
  const now = Date.parse('2026-12-07T08:00:00Z');
  const fix = (ago: number) => encodeLastLocation(13.07, 80.26, now - ago);

  /** Online drivers with their `driver:lastfix` (null: none); [onTrip]: drivers with an active trip. */
  function setup(online: Record<string, string | null>, onTrip: string[] = []) {
    const steps: string[] = [];
    const prisma = {
      driver: { findMany: async () => Object.keys(online).map((id) => ({ id })) },
      trip: {
        findMany: async ({ where }: { where: { driverId: { in: string[] } } }) =>
          where.driverId.in.filter((id) => onTrip.includes(id)).map((driverId) => ({ driverId })),
      },
    } as unknown as PrismaService;
    const redis = {
      mget: async (...keys: string[]) => keys.map((k) => online[k.slice(k.lastIndexOf(':') + 1)] ?? null),
      set: async (key: string) => void steps.push(`mark ${key}`),
    } as unknown as RedisService;
    const statusSync = { changed: async (id: string) => void steps.push(`offline ${id}`) } as unknown as DriverStatusSync;
    return { sweep: new QuietDriverSweep(prisma, redis, {} as JobsService, statusSync), steps };
  }

  it('takes offline the drivers with no GPS for a while and no trip, then marks them', async () => {
    const { sweep, steps } = setup({ fresh: fix(30_000), quiet: fix(2 * 86_400_000), none: null, riding: fix(QUIET_AFTER_MS) }, ['riding']);
    expect(await sweep.sweep(now)).toBe(2);
    expect(steps).toEqual(['offline quiet', `mark ${quietMarkKey('quiet')}`, 'offline none', `mark ${quietMarkKey('none')}`]);
  });

  it('nothing to do with nobody online', async () => {
    const { sweep, steps } = setup({});
    expect(await sweep.sweep(now)).toBe(0);
    expect(steps).toEqual([]);
  });
});
