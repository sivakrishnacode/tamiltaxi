import type { TripOffer, TripSearch } from '../../generated/prisma/client.js';
import { TripOfferOutcome, type VehicleKind } from '../../generated/prisma/enums.js';

/** A logged offer as read for the admin trip page: with the driver and, when sent by hand, who sent it. */
export type DispatchOfferRow = TripOffer & {
  readonly driver: { readonly id: string; readonly plate: string; readonly vehicleKind: VehicleKind; readonly user: { readonly name: string | null; readonly phone: string } };
};

export interface DispatchOfferView {
  readonly id: string;
  readonly driver: { readonly id: string; readonly name: string | null; readonly phone: string; readonly plate: string; readonly vehicleKind: VehicleKind };
  /** The admin who offered it by hand; null when dispatch did. */
  readonly byAdmin: { readonly id: string; readonly name: string | null } | null;
  readonly pickupKm: number | null;
  readonly pickupEtaMin: number | null;
  readonly offeredAt: Date;
  /** Null while the offer is open. */
  readonly outcome: TripOfferOutcome | null;
  readonly answeredAt: Date | null;
  /** Seconds from the offer to its end (answer, timeout, close); null while open and for skips. */
  readonly answerSeconds: number | null;
}

export type DispatchSearchView = Pick<TripSearch, 'id' | 'at' | 'lastAt' | 'repeats' | 'radiusKm' | 'inRange' | 'eligible'>;

export interface DispatchSummary {
  readonly firstSearchAt: Date | null;
  /** When a driver first took it (a driver who dropped it later still counts). */
  readonly acceptedAt: Date | null;
  /** Seconds from the start of the search to [acceptedAt]; without an accept, to the last thing logged. Null with no log. */
  readonly waitSeconds: number | null;
  /** Search rounds, repeats counted. */
  readonly searchRounds: number;
  /** Requests drivers got (skips not counted). */
  readonly offersSent: number;
  /** Offers and skips by how they ended (OPEN: still open). */
  readonly byOutcome: Record<TripOfferOutcome | 'OPEN', number>;
}

/** GET /admin/trips/:id/dispatch: who got this ride, and every search round, oldest first. */
export interface DispatchLogView {
  readonly searches: DispatchSearchView[];
  readonly offers: DispatchOfferView[];
  readonly summary: DispatchSummary;
}

const SKIPS: readonly TripOfferOutcome[] = [TripOfferOutcome.SKIPPED_BUSY, TripOfferOutcome.SKIPPED_FULL];

const seconds = (from: Date, to: Date): number => Math.max(0, Math.round((to.getTime() - from.getTime()) / 1000));

/**
 * The dispatch log of a trip for the admin trip page, from its rows ([searches] and [offers] in any order; [admins]:
 * who offered it by hand). [searchFrom]: when the trip's search started (Trip.searchFrom). [isSearching]: the trip
 * still looks for a driver; once it doesn't, an offer the log left open (its row was written just after the search
 * closed) shows as CLOSED.
 */
export function dispatchLogView(input: {
  searchFrom: Date;
  isSearching: boolean;
  searches: readonly TripSearch[];
  offers: readonly DispatchOfferRow[];
  admins: readonly { id: string; name: string | null }[];
}): DispatchLogView {
  const admins = new Map(input.admins.map((a) => [a.id, a]));
  const searches = [...input.searches]
    .sort((a, b) => a.at.getTime() - b.at.getTime())
    .map(({ id, at, lastAt, repeats, radiusKm, inRange, eligible }) => ({ id, at, lastAt, repeats, radiusKm, inRange, eligible }));
  const offers = [...input.offers]
    .sort((a, b) => a.offeredAt.getTime() - b.offeredAt.getTime())
    .map(
      (o): DispatchOfferView => ({
        id: o.id,
        driver: { id: o.driver.id, name: o.driver.user.name, phone: o.driver.user.phone, plate: o.driver.plate, vehicleKind: o.driver.vehicleKind },
        byAdmin: o.byId ? (admins.get(o.byId) ?? { id: o.byId, name: null }) : null,
        pickupKm: o.pickupKm,
        pickupEtaMin: o.pickupEtaMin,
        offeredAt: o.offeredAt,
        outcome: o.outcome ?? (input.isSearching ? null : TripOfferOutcome.CLOSED),
        answeredAt: o.answeredAt,
        answerSeconds: o.answeredAt ? seconds(o.offeredAt, o.answeredAt) : null,
      }),
    );
  const byOutcome = Object.fromEntries([...Object.values(TripOfferOutcome), 'OPEN'].map((k) => [k, 0])) as Record<TripOfferOutcome | 'OPEN', number>;
  for (const o of offers) byOutcome[o.outcome ?? 'OPEN']++;
  const acceptedAt = offers.find((o) => o.outcome === TripOfferOutcome.ACCEPTED)?.answeredAt ?? null;
  const moments = [...searches.map((x) => x.lastAt), ...offers.map((o) => o.answeredAt ?? o.offeredAt)];
  const lastAt = moments.length ? new Date(Math.max(...moments.map((d) => d.getTime()))) : null;
  const end = acceptedAt ?? lastAt;
  return {
    searches,
    offers,
    summary: {
      firstSearchAt: searches[0]?.at ?? null,
      acceptedAt,
      waitSeconds: end ? seconds(input.searchFrom, end) : null,
      searchRounds: searches.reduce((n, x) => n + x.repeats, 0),
      offersSent: offers.filter((o) => !o.outcome || !SKIPS.includes(o.outcome)).length,
      byOutcome,
    },
  };
}
