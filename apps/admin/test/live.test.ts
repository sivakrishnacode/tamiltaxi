import { describe, expect, it } from "vitest";

import { formatSeen, liveCounts, riderFreshness } from "@/lib/live";
import type { LiveDriver, LiveTrip } from "@/lib/types";

const now = Date.UTC(2026, 11, 7, 13, 0);
const minutesAgo = (m: number) => new Date(now - m * 60_000).toISOString();

describe("riderFreshness", () => {
  it("is now while the app map is likely open, recent within 15 min, else older", () => {
    expect(riderFreshness(minutesAgo(0), now)).toBe("now");
    expect(riderFreshness(minutesAgo(2), now)).toBe("now");
    expect(riderFreshness(minutesAgo(3), now)).toBe("recent");
    expect(riderFreshness(minutesAgo(15), now)).toBe("recent");
    expect(riderFreshness(minutesAgo(16), now)).toBe("older");
  });
});

describe("formatSeen", () => {
  it("says how long ago", () => {
    expect(formatSeen(minutesAgo(0.5), new Date(now))).toBe("just now");
    expect(formatSeen(minutesAgo(3), new Date(now))).toBe("3 min ago");
    expect(formatSeen(minutesAgo(125), new Date(now))).toBe("2 h ago");
  });
});

describe("liveCounts", () => {
  const driver = (id: string, activeTripId: string | null): LiveDriver => ({ driverId: id, name: null, vehicleKind: "BIKE", plate: "TN 66 A 1", lat: 11, lng: 77, activeTripId });
  const trip = (id: string, status: LiveTrip["status"]): LiveTrip => ({
    id,
    kind: "RIDE",
    status,
    vehicleKind: "BIKE",
    pickupName: "A",
    pickupLat: 11,
    pickupLng: 77,
    dropName: "B",
    dropLat: 11.1,
    dropLng: 77.1,
    fareTotal: 50,
    driverId: null,
    createdAt: minutesAgo(1),
  });

  it("splits drivers into free and on a trip, and counts bookings still searching", () => {
    expect(liveCounts({ drivers: [driver("a", null), driver("b", "t1"), driver("c", null)], trips: [trip("t1", "IN_PROGRESS"), trip("t2", "SEARCHING")] })).toEqual({
      online: 3,
      free: 2,
      onTrip: 1,
      searching: 1,
      trips: 2,
    });
  });

  it("is all zeros when nothing is live", () => {
    expect(liveCounts({ drivers: [], trips: [] })).toEqual({ online: 0, free: 0, onTrip: 0, searching: 0, trips: 0 });
  });
});
