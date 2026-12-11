import { describe, expect, it } from "vitest";

import { dispatchHeadline, dispatchRows, formatClock, formatSeconds, offerOutcome, pickupLine, searchLine } from "@/lib/dispatch";
import type { DispatchLog, DispatchOffer, DispatchSearch } from "@/lib/types";

/** 9:41:[s] pm IST on 11 Dec 2026. */
const at = (s: number): string => new Date(Date.UTC(2026, 11, 11, 16, 11, s)).toISOString();

const search = (over: Partial<DispatchSearch> = {}): DispatchSearch => ({
  id: "s1",
  at: at(0),
  lastAt: at(0),
  repeats: 1,
  radiusKm: 5,
  inRange: 3,
  eligible: 2,
  ...over,
});

const offer = (over: Partial<DispatchOffer> = {}): DispatchOffer => ({
  id: "o1",
  driver: { id: "d1", name: "Karthik", phone: "+919000000002", plate: "TN 37 AB 1234", vehicleKind: "AUTO" },
  byAdmin: null,
  pickupKm: 1.24,
  pickupEtaMin: 4,
  offeredAt: at(2),
  outcome: null,
  answeredAt: null,
  answerSeconds: null,
  ...over,
});

const NONE = { ACCEPTED: 0, DECLINED: 0, TIMED_OUT: 0, RELEASED: 0, CLOSED: 0, SKIPPED_BUSY: 0, SKIPPED_FULL: 0, OPEN: 0 };

function log(over: Partial<DispatchLog["summary"]> = {}, rows: Partial<Pick<DispatchLog, "searches" | "offers">> = {}): DispatchLog {
  return {
    searches: rows.searches ?? [search()],
    offers: rows.offers ?? [offer()],
    summary: { firstSearchAt: at(0), acceptedAt: null, waitSeconds: null, searchRounds: 1, offersSent: 1, byOutcome: NONE, ...over },
  };
}

describe("dispatch log wording", () => {
  it("formats seconds and clock times", () => {
    expect(formatSeconds(24)).toBe("24 s");
    expect(formatSeconds(90)).toBe("1 min 30 s");
    expect(formatSeconds(120)).toBe("2 min");
    expect(formatSeconds(3900)).toBe("1 h 5 min");
    expect(formatClock(at(31))).toBe("9:41:31 pm");
  });

  it("heads the card with how the search went", () => {
    expect(dispatchHeadline(log({ acceptedAt: at(24), waitSeconds: 24 }), "COMPLETED")).toEqual({ text: "Driver found in 24 s", tone: "success" });
    expect(dispatchHeadline(log({ searchRounds: 12, offersSent: 3, waitSeconds: 90 }), "NO_DRIVERS")).toEqual({ text: "No driver: 12 searches, 3 offers in 1 min 30 s", tone: "warning" });
    expect(dispatchHeadline(log({ searchRounds: 1, offersSent: 1 }), "SEARCHING")).toEqual({ text: "Searching: 1 search, 1 offer so far", tone: "brand" });
    // A trip sent back to searching after a driver dropped it reads as searching, not "found".
    expect(dispatchHeadline(log({ acceptedAt: at(24), waitSeconds: 24, searchRounds: 3, offersSent: 2 }), "SEARCHING")?.text).toBe("Searching: 3 searches, 2 offers so far");
    expect(dispatchHeadline(log({}, { searches: [], offers: [] }), "COMPLETED")).toBeNull();
    // No accept logged, but a driver has the trip; the rider cancelled before any driver took it.
    expect(dispatchHeadline(log({ searchRounds: 2, offersSent: 1, waitSeconds: 9 }), "DRIVER_ARRIVED")).toEqual({ text: "Driver found", tone: "success" });
    expect(dispatchHeadline(log({ searchRounds: 2, offersSent: 1, waitSeconds: 9 }), "CANCELLED")).toEqual({ text: "Cancelled while searching: 2 searches, 1 offer in 9 s", tone: "neutral" });
  });

  it("words a search round, folding repeats", () => {
    expect(searchLine(search())).toBe("Searched 5 km: 3 in range, 2 eligible");
    expect(searchLine(search({ radiusKm: 5.44, repeats: 7, lastAt: at(31) }))).toBe("Searched 5.4 km: 3 in range, 2 eligible (×7, to 9:41:31 pm)");
    expect(searchLine(search({ inRange: 0, eligible: 0, radiusKm: 15 }))).toBe("Searched 15 km: nobody in range");
    expect(searchLine(search({ inRange: 2, eligible: 0 }))).toBe("Searched 5 km: 2 in range, none eligible");
  });

  it("words each outcome with the seconds it took", () => {
    expect(offerOutcome(offer({ outcome: "ACCEPTED", answerSeconds: 6 })).label).toBe("Accepted after 6 s");
    expect(offerOutcome(offer({ outcome: "DECLINED", answerSeconds: 4 }))).toMatchObject({ label: "Declined after 4 s", tone: "error" });
    expect(offerOutcome(offer({ outcome: "TIMED_OUT", answerSeconds: 15 })).label).toBe("No answer in 15 s");
    expect(offerOutcome(offer({ outcome: "CLOSED", answerSeconds: 8 })).label).toBe("Closed after 8 s");
    expect(offerOutcome(offer({ outcome: "SKIPPED_BUSY" }))).toMatchObject({ label: "Skipped: on a trip", tone: "muted" });
    expect(offerOutcome(offer())).toMatchObject({ label: "Waiting for an answer", tone: "brand" });
  });

  it("shows the distance to the pickup only when known", () => {
    expect(pickupLine(offer())).toBe("1.2 km · 4 min to the pickup");
    expect(pickupLine(offer({ pickupEtaMin: null }))).toBe("1.2 km to the pickup");
    expect(pickupLine(offer({ pickupKm: null, pickupEtaMin: null }))).toBeNull();
  });

  it("merges rounds and offers in time order, a round before the offers it led to", () => {
    const rows = dispatchRows({
      searches: [search({ id: "s1", at: at(0) }), search({ id: "s2", at: at(10) })],
      offers: [offer({ id: "o2", offeredAt: at(10) }), offer({ id: "o1", offeredAt: at(2) })],
    });
    expect(rows.map((r) => (r.kind === "search" ? r.search.id : r.offer.id))).toEqual(["s1", "o1", "s2", "o2"]);
  });
});
