import { describe, expect, it } from "vitest";

import { cityIdAt, formatSeen, liveCounts, riderFreshness, serviceSets } from "@/lib/live";
import { circleCells } from "@/lib/hex";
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

describe("cityIdAt", () => {
  // Two cities with 10 km service areas, and a third whose area is empty.
  const kovai = { id: "coimbatore", centerLat: 11.0168, centerLng: 76.9558, h3Resolution: 8, serviceCells: circleCells(11.0168, 76.9558, 10, 8) };
  const chennai = { id: "chennai", centerLat: 13.0827, centerLng: 80.2707, h3Resolution: 8, serviceCells: circleCells(13.0827, 80.2707, 10, 8) };
  const madurai = { id: "madurai", centerLat: 9.9252, centerLng: 78.1198, h3Resolution: 8, serviceCells: [] };
  const cities = [kovai, chennai, madurai];
  const sets = serviceSets(cities);

  it("puts a point in the city whose service area holds it", () => {
    expect(cityIdAt(11.0168, 76.9558, cities, sets)).toBe("coimbatore");
    expect(cityIdAt(13.06, 80.25, cities, sets)).toBe("chennai");
  });

  it("puts a point outside every service area in the nearest city", () => {
    expect(cityIdAt(11.1085, 77.3411, cities, sets)).toBe("coimbatore"); // Tiruppur
    expect(cityIdAt(12.9246, 80.1926, cities, sets)).toBe("chennai"); // Medavakkam, ~18 km out of this 10 km area
    expect(cityIdAt(9.93, 78.12, cities, sets)).toBe("madurai");
  });

  it("is null without cities", () => {
    expect(cityIdAt(11, 77, [], new Map())).toBeNull();
  });
});
