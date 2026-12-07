import { Injectable, Logger, type OnApplicationBootstrap, type OnModuleInit } from '@nestjs/common';

import { JobsService } from '../../core/jobs/jobs.service.js';
import { PrismaService } from '../../core/prisma/prisma.service.js';
import { RedisService } from '../../core/redis/redis.service.js';
import { ON_TRIP } from '../drivers/drivers.service.js';
import { driverLastFixKey } from '../drivers/last-location.js';
import { isQuiet, QUIET_MARK_TTL_S, QUIET_SWEEP_EVERY_MS, QUIET_SWEEP_ID, QUIET_SWEEP_JOB, quietMarkKey } from '../drivers/quiet-drivers.js';
import { DriverStatusSync } from './driver-status-sync.service.js';

/**
 * Every [QUIET_SWEEP_EVERY_MS] (job `drivers.quiet-sweep`): online drivers whose app has sent no GPS for a while and
 * who have no active trip go offline (drivers/quiet-drivers.ts), so the online counts and badges match the drivers
 * dispatch can reach. Their app hears `driver.status` if it is still connected.
 */
@Injectable()
export class QuietDriverSweep implements OnModuleInit, OnApplicationBootstrap {
  private readonly logger = new Logger(QuietDriverSweep.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
    private readonly jobs: JobsService,
    private readonly statusSync: DriverStatusSync,
  ) {}

  onModuleInit(): void {
    this.jobs.register(QUIET_SWEEP_JOB, () => this.sweepJob());
  }

  /** Starts the sweep unless it is already scheduled (restarts never pile it up). */
  async onApplicationBootstrap(): Promise<void> {
    if ((await this.jobs.scheduledAt(QUIET_SWEEP_JOB, QUIET_SWEEP_ID)) === null) {
      await this.jobs.schedule(QUIET_SWEEP_JOB, QUIET_SWEEP_ID, Date.now() + 60_000);
    }
  }

  /** The repeating job: the next run is scheduled first, so a failing sweep never stops it. */
  private async sweepJob(): Promise<void> {
    await this.jobs.schedule(QUIET_SWEEP_JOB, QUIET_SWEEP_ID, Date.now() + QUIET_SWEEP_EVERY_MS);
    try {
      const n = await this.sweep(Date.now());
      if (n) this.logger.log(`Took ${n} quiet driver(s) offline`);
    } catch (e) {
      this.logger.warn(`Quiet driver sweep failed: ${(e as Error).message}`);
    }
  }

  /** Takes the quiet drivers offline; returns how many. */
  async sweep(now: number): Promise<number> {
    const ids = (await this.prisma.driver.findMany({ where: { isOnline: true }, select: { id: true } })).map((d) => d.id);
    if (!ids.length) return 0;
    const fixes = await this.redis.mget(...ids.map(driverLastFixKey));
    const quiet = ids.filter((_, i) => isQuiet(fixes[i], now));
    if (!quiet.length) return 0;
    // A trip goes on without GPS (the app catches up when it is back): its driver stays online.
    const onTrip = await this.prisma.trip.findMany({ where: { driverId: { in: quiet }, status: { in: ON_TRIP } }, select: { driverId: true } });
    const busy = new Set(onTrip.map((t) => t.driverId));
    let n = 0;
    for (const id of quiet.filter((d) => !busy.has(d))) {
      await this.statusSync.changed(id, { offline: true });
      // After going offline, which clears it: the app's next fixes, if it is only out of reach, bring the driver back.
      await this.redis.set(quietMarkKey(id), '1', 'EX', QUIET_MARK_TTL_S);
      n++;
    }
    return n;
  }
}
