import { Injectable, Logger } from '@nestjs/common';

import { PrismaService } from '../../core/prisma/prisma.service.js';
import { RedisService } from '../../core/redis/redis.service.js';
import { TripOfferOutcome } from '../../generated/prisma/enums.js';

/** The trip's last search-round row and what it found (`<row id>|<radius>|<in range>|<eligible>`), to fold repeats. */
export const searchLogKey = (tripId: string): string => `dispatch:${tripId}:searchlog`;
/** A skip of [driverId] for [outcome] is logged once per trip (re-searches run every few seconds). */
const skipLogKey = (tripId: string, driverId: string, outcome: TripOfferOutcome): string => `dispatch:${tripId}:skiplog:${driverId}:${outcome}`;
/** As long as the other dispatch keys of a trip. */
const KEEP_S = 900;

type Answer = typeof TripOfferOutcome.DECLINED | typeof TripOfferOutcome.TIMED_OUT | typeof TripOfferOutcome.RELEASED;
type Skip = typeof TripOfferOutcome.SKIPPED_BUSY | typeof TripOfferOutcome.SKIPPED_FULL;

/**
 * The dispatch log (admin trip page, "Who got this ride"): every search round ([TripSearch]) and every driver the trip
 * was offered to or skipped ([TripOffer]) with how it ended, kept after the Redis dispatch state expires. Written by
 * DispatchService where each thing happens. Best effort: a failed write is logged and dropped, never fails dispatch.
 */
@Injectable()
export class DispatchLogService {
  private readonly logger = new Logger(DispatchLogService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  /** A search round found [inRange] drivers within [radiusKm], [eligible] of them left to rank; a repeat of the last round folds into it. */
  async searched(tripId: string, round: { radiusKm: number; inRange: number; eligible: number }): Promise<void> {
    await this.safely(`search of ${tripId}`, async () => {
      const found = `${round.radiusKm}|${round.inRange}|${round.eligible}`;
      const last = await this.redis.get(searchLogKey(tripId));
      const cut = last?.indexOf('|') ?? -1;
      if (last && cut > 0 && last.slice(cut + 1) === found) {
        const { count } = await this.prisma.tripSearch.updateMany({ where: { id: last.slice(0, cut) }, data: { repeats: { increment: 1 }, lastAt: new Date() } });
        if (count > 0) {
          await this.redis.expire(searchLogKey(tripId), KEEP_S);
          return;
        }
      }
      const row = await this.prisma.tripSearch.create({ data: { tripId, ...round }, select: { id: true } });
      await this.redis.set(searchLogKey(tripId), `${row.id}|${found}`, 'EX', KEEP_S);
    });
  }

  /** The trip went to [driverId] (by the admin [byId], or by dispatch when null), with what their card showed. */
  async offered(tripId: string, driverId: string, card: { pickupKm: number | null; pickupEtaMin: number | null }, byId: string | null): Promise<void> {
    await this.safely(`offer of ${tripId} to ${driverId}`, () =>
      this.prisma.tripOffer.create({ data: { tripId, driverId, pickupKm: card.pickupKm, pickupEtaMin: card.pickupEtaMin, byId } }),
    );
  }

  /** [driverId] was next in line but got nothing ([outcome]); once per trip, driver and reason. */
  async skipped(tripId: string, driverId: string, outcome: Skip): Promise<void> {
    await this.safely(`skip of ${driverId} on ${tripId}`, async () => {
      if ((await this.redis.set(skipLogKey(tripId, driverId, outcome), '1', 'EX', KEEP_S, 'NX')) !== 'OK') return;
      await this.prisma.tripOffer.create({ data: { tripId, driverId, outcome } });
    });
  }

  /** [driverId]'s open offer of the trip ended with [outcome]. */
  async answered(tripId: string, driverId: string, outcome: Answer): Promise<void> {
    await this.safely(`${outcome} of ${tripId} by ${driverId}`, () =>
      this.prisma.tripOffer.updateMany({ where: { tripId, driverId, outcome: null }, data: { outcome, answeredAt: new Date() } }),
    );
  }

  /**
   * [driverId] got the trip. It wins over what a race wrote first (their offer timed out, or the search closed, while
   * the accept was landing): their latest offer row becomes ACCEPTED unless they declined it.
   */
  async accepted(tripId: string, driverId: string): Promise<void> {
    await this.safely(`accept of ${tripId} by ${driverId}`, async () => {
      const row = await this.prisma.tripOffer.findFirst({
        where: {
          tripId,
          driverId,
          OR: [{ outcome: null }, { outcome: { in: [TripOfferOutcome.TIMED_OUT, TripOfferOutcome.CLOSED, TripOfferOutcome.RELEASED] } }],
        },
        orderBy: { offeredAt: 'desc' },
        select: { id: true },
      });
      if (row) await this.prisma.tripOffer.update({ where: { id: row.id }, data: { outcome: TripOfferOutcome.ACCEPTED, answeredAt: new Date() } });
    });
  }

  /** The search ended: every offer of the trip still open closes. */
  async closed(tripId: string): Promise<void> {
    await this.safely(`close of ${tripId}`, () =>
      this.prisma.tripOffer.updateMany({ where: { tripId, outcome: null }, data: { outcome: TripOfferOutcome.CLOSED, answeredAt: new Date() } }),
    );
  }

  private async safely(what: string, write: () => Promise<unknown>): Promise<void> {
    try {
      await write();
    } catch (e) {
      this.logger.warn(`Dispatch log (${what}) not written: ${(e as Error).message}`);
    }
  }
}
