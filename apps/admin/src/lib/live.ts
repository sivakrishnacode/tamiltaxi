// The Live map's numbers and rider freshness (unit-tested; live-view.tsx and live-map.tsx draw them).
import { formatAgo } from "./format";
import { cellAt } from "./hex";
import type { LiveData } from "./types";

/** Rider dots on the Live map ("you are here" blue, apart from every vehicle colour). */
export const RIDER_COLOR = "#2563EB";

/** Time windows for the rider layer, in minutes (the API keeps a day). */
export const RIDER_WINDOWS = [15, 60, 360, 1440] as const;
export type RiderWindow = (typeof RIDER_WINDOWS)[number];

export const RIDER_WINDOW_LABEL: Record<RiderWindow, string> = { 15: "last 15 min", 60: "last hour", 360: "last 6 h", 1440: "last 24 h" };

export type RiderFreshness = "now" | "recent" | "older";

/**
 * How fresh a rider's pin is: "now" while their app map is most likely still open (it asks every 15 s), "recent" within
 * a quarter of an hour, else "older".
 */
export function riderFreshness(at: string, now: number = Date.now()): RiderFreshness {
  const min = (now - Date.parse(at)) / 60_000;
  if (min <= 2) return "now";
  return min <= 15 ? "recent" : "older";
}

/** "just now", "3 min ago", "2 h ago": when a rider was last seen. */
export function formatSeen(at: string, now: Date = new Date()): string {
  const ago = formatAgo(at, now);
  return ago === "just now" || ago === "–" ? ago : `${ago} ago`;
}

export interface LiveCounts {
  readonly online: number;
  readonly free: number;
  readonly onTrip: number;
  /** Bookings still looking for a driver. */
  readonly searching: number;
  readonly trips: number;
}

export function liveCounts(data: LiveData): LiveCounts {
  const onTrip = data.drivers.filter((d) => d.activeTripId).length;
  return {
    online: data.drivers.length,
    free: data.drivers.length - onTrip,
    onTrip,
    searching: data.trips.filter((t) => t.status === "SEARCHING").length,
    trips: data.trips.length,
  };
}

/** What the city picker needs of a city to tell where a point belongs. */
export interface CityArea {
  readonly id: string;
  readonly centerLat: number;
  readonly centerLng: number;
  readonly h3Resolution: number;
  readonly serviceCells: readonly string[];
}

/** Each city's service cells as a set, for [cityIdAt]. */
export function serviceSets(cities: readonly CityArea[]): Map<string, Set<string>> {
  return new Map(cities.map((c) => [c.id, new Set(c.serviceCells)]));
}

/**
 * The city a point counts for on the Live map: the one whose service area holds it, else the nearest by centre (a
 * driver or rider just outside). Null without cities.
 */
export function cityIdAt(lat: number, lng: number, cities: readonly CityArea[], sets: ReadonlyMap<string, ReadonlySet<string>>): string | null {
  for (const c of cities) if (sets.get(c.id)?.has(cellAt(lat, lng, c.h3Resolution))) return c.id;
  let best: string | null = null;
  let bestD = Infinity;
  for (const c of cities) {
    const d = (c.centerLat - lat) ** 2 + (c.centerLng - lng) ** 2;
    if (d < bestD) {
      bestD = d;
      best = c.id;
    }
  }
  return best;
}
