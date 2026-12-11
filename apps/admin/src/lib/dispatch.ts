// The dispatch log ("Who got this ride") and the drivers near a searching trip's pickup, as the admin trip page words
// them. Pure (unit-tested).
import { TIME_ZONE } from "./format";
import type { DispatchLog, DispatchOffer, DispatchSearch, NearbyDriverState, TripStatus } from "./types";

/** How often a searching trip's page refreshes (no admin realtime channel). */
export const SEARCHING_REFRESH_MS = 10_000;

export type DispatchTone = "success" | "warning" | "error" | "brand" | "neutral" | "muted";

/** "24 s", "1 min 30 s", "2 min", "1 h 5 min". */
export function formatSeconds(total: number): string {
  const s = Math.max(0, Math.round(total));
  if (s < 60) return `${s} s`;
  const min = Math.floor(s / 60);
  if (min < 60) return s % 60 ? `${min} min ${s % 60} s` : `${min} min`;
  return min % 60 ? `${Math.floor(min / 60)} h ${min % 60} min` : `${Math.floor(min / 60)} h`;
}

const clock = new Intl.DateTimeFormat("en-IN", { timeZone: TIME_ZONE, hour: "numeric", minute: "2-digit", second: "2-digit", hour12: true });

/** "9:41:31 pm": search rounds and offers seconds apart. */
export function formatClock(value: string | Date): string {
  return clock.format(value instanceof Date ? value : new Date(value)).toLowerCase();
}

const count = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;

/** Statuses of a trip a driver has taken. */
const HAS_DRIVER: readonly TripStatus[] = ["DRIVER_ASSIGNED", "DRIVER_ARRIVED", "IN_PROGRESS", "PICKED_UP", "COMPLETED", "DELIVERED"];

/**
 * The card's headline: "Driver found in 24 s", "Searching: 3 searches, 1 offer so far", "No driver: 12 searches,
 * 3 offers in 1 min 30 s", "Cancelled while searching: …". Null when nothing was logged (booked before the log, or
 * never searched).
 */
export function dispatchHeadline(log: DispatchLog, status: TripStatus): { text: string; tone: DispatchTone } | null {
  const { summary: s } = log;
  if (log.searches.length === 0 && log.offers.length === 0) return null;
  const counts = `${count(s.searchRounds, "search", "searches")}, ${count(s.offersSent, "offer", "offers")}`;
  const took = s.waitSeconds !== null ? ` in ${formatSeconds(s.waitSeconds)}` : "";
  if (status === "SEARCHING") return { text: `Searching: ${counts} so far`, tone: "brand" };
  if (s.acceptedAt) return { text: `Driver found${took}`, tone: "success" };
  // The accept wasn't logged (a failed write): the trip's status still says a driver took it.
  if (HAS_DRIVER.includes(status)) return { text: "Driver found", tone: "success" };
  if (status === "CANCELLED") return { text: `Cancelled while searching: ${counts}${took}`, tone: "neutral" };
  return { text: `No driver: ${counts}${took}`, tone: "warning" };
}

const km = (n: number): string => `${Number(n.toFixed(1))} km`;

/** "Searched 5 km: 3 in range, 2 eligible", with "(×7, to 9:41:31 pm)" when the same round repeated. */
export function searchLine(s: DispatchSearch): string {
  const found = s.inRange === 0 ? "nobody in range" : `${s.inRange} in range, ${s.eligible === 0 ? "none" : s.eligible} eligible`;
  const repeated = s.repeats > 1 ? ` (×${s.repeats}, to ${formatClock(s.lastAt)})` : "";
  return `Searched ${km(s.radiusKm)}: ${found}${repeated}`;
}

/** "1.2 km · 4 min to the pickup"; null when the driver had no GPS fix (and for skips). */
export function pickupLine(o: Pick<DispatchOffer, "pickupKm" | "pickupEtaMin">): string | null {
  if (o.pickupKm === null && o.pickupEtaMin === null) return null;
  return [o.pickupKm !== null && km(o.pickupKm), o.pickupEtaMin !== null && `${o.pickupEtaMin} min`].filter(Boolean).join(" · ") + " to the pickup";
}

/** The offer's outcome pill ("Declined after 4 s", "No answer in 15 s") and what it means. */
export function offerOutcome(o: Pick<DispatchOffer, "outcome" | "answerSeconds">): { label: string; tone: DispatchTone; hint: string | null } {
  const after = o.answerSeconds !== null ? ` after ${formatSeconds(o.answerSeconds)}` : "";
  switch (o.outcome) {
    case null:
      return { label: "Waiting for an answer", tone: "brand", hint: null };
    case "ACCEPTED":
      return { label: `Accepted${after}`, tone: "success", hint: null };
    case "DECLINED":
      return { label: `Declined${after}`, tone: "error", hint: null };
    case "TIMED_OUT":
      return { label: o.answerSeconds !== null ? `No answer in ${formatSeconds(o.answerSeconds)}` : "No answer", tone: "warning", hint: null };
    case "RELEASED":
      return { label: `Passed on${after}`, tone: "neutral", hint: "They took another trip or were paused (not counted against them)" };
    case "CLOSED":
      return { label: `Closed${after}`, tone: "neutral", hint: "Another driver took it, the rider cancelled or the search ended" };
    case "SKIPPED_BUSY":
      return { label: "Skipped: on a trip", tone: "muted", hint: "Next in line, but on another trip: nothing was sent" };
    case "SKIPPED_FULL":
      return { label: "Skipped: requests full", tone: "muted", hint: "Next in line, but already had as many requests open as allowed: nothing was sent" };
  }
}

export const isSkip = (o: Pick<DispatchOffer, "outcome">): boolean => o.outcome === "SKIPPED_BUSY" || o.outcome === "SKIPPED_FULL";

export type DispatchRow = { readonly kind: "search"; readonly at: string; readonly search: DispatchSearch } | { readonly kind: "offer"; readonly at: string; readonly offer: DispatchOffer };

/** Search rounds and offers in one list, oldest first (a round before the offers it led to). */
export function dispatchRows(log: Pick<DispatchLog, "searches" | "offers">): DispatchRow[] {
  const rows: DispatchRow[] = [
    ...log.searches.map((search) => ({ kind: "search" as const, at: search.at, search })),
    ...log.offers.map((offer) => ({ kind: "offer" as const, at: offer.offeredAt, offer })),
  ];
  return rows.sort((a, b) => Date.parse(a.at) - Date.parse(b.at) || (a.kind === b.kind ? 0 : a.kind === "search" ? -1 : 1));
}

/** The drivers-near-the-pickup list's state pill. */
export const NEARBY_STATE: Record<NearbyDriverState, { label: string; tone: DispatchTone }> = {
  FREE: { label: "Free", tone: "success" },
  OFFERED: { label: "Has the request", tone: "brand" },
  DECLINED: { label: "Declined", tone: "error" },
  ON_TRIP: { label: "On a trip", tone: "neutral" },
  OFFLINE: { label: "Offline", tone: "muted" },
  EXCLUDED: { label: "Dropped this trip", tone: "error" },
};
