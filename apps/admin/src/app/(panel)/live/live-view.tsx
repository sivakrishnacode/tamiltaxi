"use client";

import { ChevronRightIcon, Loader2Icon, LocateFixedIcon, MapPinIcon, RadarIcon, RefreshCwIcon, UsersIcon } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { EmptyState } from "@/components/common/page";
import { StatusBadge } from "@/components/common/status";
import { VEHICLE_COLORS } from "@/components/map/colors";
import { demandColor, type DemandHover } from "@/components/map/google/demand-layer";
import { type CityFocus, LiveMap, type LivePick } from "@/components/map/google/live-map";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { displayName, formatAgo, formatInr, formatTime, shortId, vehicleLabel } from "@/lib/format";
import { METRIC_LABEL } from "@/lib/heat";
import { cityIdAt, formatSeen, liveCounts, RIDER_COLOR, RIDER_WINDOW_LABEL, RIDER_WINDOWS, riderFreshness, type RiderWindow, serviceSets } from "@/lib/live";
import { NO_CITY_VIEW } from "@/lib/map-view";
import { HEATMAP_METRICS, type DemandSnapshot, type HeatmapMetric, type LiveData, type LiveRider, type VehicleKind } from "@/lib/types";
import { cn } from "@/lib/utils";

const POLL_MS = 10_000;
/** The API recomputes demand every 60 s; poll a bit faster so the map is never more than ~a minute old. */
const DEMAND_POLL_MS = 30_000;

interface Payload {
  readonly live: LiveData;
  readonly riders: LiveRider[] | null;
  readonly at: string;
}

interface LiveCity {
  readonly id: string;
  readonly name: string;
  readonly centerLat: number;
  readonly centerLng: number;
  readonly placeId: string | null;
  readonly h3Resolution: number;
  readonly serviceCells: string[];
}

/** The city picker's "every city" value. */
const ALL = "ALL";

type Tab = "drivers" | "trips" | "riders" | "surge";
const TAB_OF: Record<LivePick["kind"], Tab> = { driver: "drivers", trip: "trips", rider: "riders" };

/** Where the map goes for [id]: a city's service area, or every city's for [ALL]. */
function focusOf(id: string, cities: readonly LiveCity[]): CityFocus | null {
  const c = cities.find((x) => x.id === id) ?? cities[0];
  if (!c) return null;
  return { center: { lat: c.centerLat, lng: c.centerLng }, cells: id === ALL ? cities.flatMap((x) => x.serviceCells) : c.serviceCells };
}

/** The city with the most online drivers and active trips (the page opens on it), else the first; [ALL] without cities. */
function busiestCityId(data: LiveData, cities: readonly LiveCity[]): string {
  if (cities.length <= 1) return cities[0]?.id ?? ALL;
  const sets = serviceSets(cities);
  const counts = new Map<string, number>();
  const add = (lat: number, lng: number) => {
    const id = cityIdAt(lat, lng, cities, sets);
    if (id) counts.set(id, (counts.get(id) ?? 0) + 1);
  };
  data.drivers.forEach((d) => add(d.lat, d.lng));
  data.trips.forEach((t) => add(t.pickupLat, t.pickupLng));
  let best = cities[0].id;
  let bestCount = 0;
  for (const [id, n] of counts) {
    if (n > bestCount) {
      best = id;
      bestCount = n;
    }
  }
  return best;
}

/** Polls /api/live every 10 s (paused while the tab is hidden). */
export function LiveView({
  initial,
  initialDemand,
  cities,
  canSeeRiders,
}: {
  initial: LiveData;
  initialDemand: DemandSnapshot | null;
  cities: LiveCity[];
  /** The staff role may see riders (riders.view): the rider layer and tab. */
  canSeeRiders: boolean;
}) {
  const [data, setData] = useState<LiveData>(initial);
  const [riders, setRiders] = useState<LiveRider[] | null>(null);
  const [riderWindow, setRiderWindow] = useState<RiderWindow | "off">(canSeeRiders ? 60 : "off");
  const [cityId, setCityId] = useState<string>(() => busiestCityId(initial, cities));
  const [cityFocus, setCityFocus] = useState<CityFocus | null>(() => focusOf(busiestCityId(initial, cities), cities));
  const [showArea, setShowArea] = useState(true);
  const [updatedAt, setUpdatedAt] = useState<Date>(() => new Date());
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setLoading] = useState(false);
  const [focus, setFocus] = useState<[number, number] | null>(null);
  const [heat, setHeat] = useState<HeatmapMetric | "off">("off");
  const [demand, setDemand] = useState<DemandSnapshot | null>(initialDemand);
  const [showDemand, setShowDemand] = useState(true);
  const [isDemandLoading, setDemandLoading] = useState(false);
  const [demandHover, setDemandHover] = useState<DemandHover | null>(null);
  const [tab, setTab] = useState<Tab>("drivers");
  const [picked, setPicked] = useState<LivePick | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const loadDemand = useCallback(async (refresh = false) => {
    setDemandLoading(true);
    try {
      const res = await fetch(`/api/demand${refresh ? "?refresh=true" : ""}`, { cache: "no-store" });
      if (res.ok) setDemand((await res.json()) as DemandSnapshot);
    } finally {
      setDemandLoading(false);
    }
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      if (document.visibilityState === "visible") void loadDemand();
    }, DEMAND_POLL_MS);
    return () => clearInterval(id);
  }, [loadDemand]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/live${riderWindow === "off" ? "" : `?riders=${riderWindow}`}`, { cache: "no-store" });
      if (res.status === 401) {
        window.location.replace("/auth/signout?expired=1");
        return;
      }
      if (!res.ok) throw new Error(((await res.json().catch(() => null)) as { message?: string } | null)?.message ?? "Update failed");
      const body = (await res.json()) as Payload;
      setData(body.live);
      setRiders(riderWindow === "off" ? null : body.riders);
      setUpdatedAt(new Date(body.at));
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Update failed");
    } finally {
      setLoading(false);
    }
  }, [riderWindow]);

  useEffect(() => {
    // First fetch on the next tick (riders; drivers and trips were server-rendered), then every 10 s.
    const first = setTimeout(() => void load(), 0);
    const id = setInterval(() => {
      if (document.visibilityState === "visible") void load();
    }, POLL_MS);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [load]);

  // A dot clicked on the map: open its tab and bring its row into view.
  useEffect(() => {
    if (!picked) return;
    listRef.current?.querySelector(`[data-pick="${picked.kind}:${picked.id}"]`)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [picked, tab]);

  const onPick = useCallback((p: LivePick) => {
    setPicked(p);
    setTab(TAB_OF[p.kind]);
  }, []);

  const showOnMap = (p: LivePick, at: [number, number]) => {
    setPicked(p);
    setFocus(at);
  };

  const city = cities.find((c) => c.id === cityId) ?? null;
  // The picked city's drivers, trips (by pickup), riders and surge areas: in its service area, or nearest to it.
  const sets = useMemo(() => serviceSets(cities), [cities]);
  const isInCity = useCallback((lat: number, lng: number) => !city || cityIdAt(lat, lng, cities, sets) === city.id, [city, cities, sets]);
  const shown = useMemo<LiveData>(
    () => ({ drivers: data.drivers.filter((d) => isInCity(d.lat, d.lng)), trips: data.trips.filter((t) => isInCity(t.pickupLat, t.pickupLng)) }),
    [data, isInCity],
  );
  const shownRiders = useMemo(() => riders?.filter((r) => isInCity(r.lat, r.lng)) ?? null, [riders, isInCity]);
  const demandCells = useMemo(() => (demand?.cells ?? []).filter((c) => isInCity(c.lat, c.lng)), [demand, isInCity]);
  const allService = useMemo(() => cities.flatMap((c) => c.serviceCells), [cities]);
  const scopeName = city?.name ?? "any city";
  const counts = liveCounts(shown);
  const surging = demandCells.filter((c) => c.multiplier > 1).sort((a, b) => b.multiplier - a.multiplier || b.requests - a.requests);
  const kinds = [...new Set(shown.drivers.map((d) => d.vehicleKind))] as VehicleKind[];
  const isPicked = (kind: LivePick["kind"], id: string) => picked?.kind === kind && picked.id === id;
  const start = city ?? cities[0];
  const center: [number, number] = start ? [start.centerLat, start.centerLng] : [NO_CITY_VIEW.center.lat, NO_CITY_VIEW.center.lng];

  return (
    <div className="grid gap-4 lg:h-[calc(100dvh-13rem)] lg:min-h-[560px] lg:grid-cols-[minmax(0,1fr)_360px] 2xl:grid-cols-[minmax(0,1fr)_400px]">
      <Card className="flex min-h-0 flex-col gap-0 overflow-hidden p-0">
        <div className="flex flex-wrap items-center gap-2 border-b px-3 py-2">
          {cities.length > 0 && (
            <div className="flex items-center gap-0.5">
              <Select
                value={cityId}
                onValueChange={(id) => {
                  setCityId(id);
                  setCityFocus(focusOf(id, cities));
                  setPicked(null);
                }}
              >
                <SelectTrigger size="sm" className="w-44 font-medium text-navy-900" aria-label="City">
                  <MapPinIcon className="text-coral-600" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {cities.length > 1 && <SelectItem value={ALL}>All cities</SelectItem>}
                  {cities.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setCityFocus(focusOf(cityId, cities))}
                aria-label={`Show all of ${city?.name ?? "the cities"}`}
                title={`Show all of ${city?.name ?? "the cities"}`}
              >
                <LocateFixedIcon />
              </Button>
            </div>
          )}
          {cities.length > 0 && <Separator orientation="vertical" className="mx-1 data-[orientation=vertical]:h-5" />}
          {canSeeRiders && (
            <Select
              value={String(riderWindow)}
              onValueChange={(v) => {
                if (v === "off") setRiders(null);
                setRiderWindow(v === "off" ? "off" : (Number(v) as RiderWindow));
              }}
            >
              <SelectTrigger size="sm" className="w-44" aria-label="Riders layer">
                <UsersIcon style={{ color: RIDER_COLOR }} />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {RIDER_WINDOWS.map((w) => (
                  <SelectItem key={w} value={String(w)}>
                    Riders: {RIDER_WINDOW_LABEL[w]}
                  </SelectItem>
                ))}
                <SelectItem value="off">No riders</SelectItem>
              </SelectContent>
            </Select>
          )}
          <Select value={heat} onValueChange={(v) => setHeat(v as HeatmapMetric | "off")}>
            <SelectTrigger size="sm" className="w-40" aria-label="Demand heat layer">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="off">No demand heat</SelectItem>
              {HEATMAP_METRICS.map((m) => (
                <SelectItem key={m} value={m}>
                  Heat: {METRIC_LABEL[m]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <label className="flex items-center gap-1.5 px-1 text-xs text-navy-700">
            <Switch checked={showDemand} onCheckedChange={setShowDemand} aria-label="Surge areas layer" /> Surge areas
          </label>
          {cities.length > 0 && (
            <label className="flex items-center gap-1.5 px-1 text-xs text-navy-700">
              <Switch checked={showArea} onCheckedChange={setShowArea} aria-label="Service area layer" /> Service area
            </label>
          )}
          <span className="ml-auto flex items-center gap-1.5 text-xs text-muted-foreground">
            {error ? (
              <>
                <span className="size-2 rounded-full bg-error" aria-hidden />
                <span className="text-error">{error}</span>
              </>
            ) : (
              <>
                <span className="relative flex size-2" aria-hidden>
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-success" />
                </span>
                Live · {formatTime(updatedAt)}
              </>
            )}
            <Button variant="ghost" size="icon-sm" onClick={() => void load()} aria-label="Refresh now" disabled={isLoading}>
              {isLoading ? <Loader2Icon className="animate-spin" /> : <RefreshCwIcon />}
            </Button>
          </span>
        </div>
        <div className="h-[65vh] min-h-96 lg:h-auto lg:flex-1">
          <LiveMap
            data={shown}
            riders={shownRiders}
            areaCells={showArea ? (city?.serviceCells ?? allService) : null}
            center={center}
            city={cityFocus}
            focus={focus}
            heat={heat === "off" ? null : heat}
            demand={showDemand ? demandCells : null}
            onDemandHover={setDemandHover}
            onPick={onPick}
            boundaries={cities.map((c) => c.placeId)}
            className="h-full rounded-none"
            overlay={
              <>
                <div className="absolute top-3 left-3 z-10 flex max-w-[calc(100%-1.5rem)] divide-x overflow-x-auto rounded-xl bg-card/95 shadow-md ring-1 ring-black/5 backdrop-blur">
                  <Stat value={counts.online} label="Online" />
                  <Stat value={counts.free} label="Free" dot="var(--color-success)" />
                  <Stat value={counts.onTrip} label="On a trip" dot="var(--color-coral-500)" />
                  <Stat value={counts.searching} label="Searching" dot="var(--color-warning)" isAlert={counts.searching > 0} />
                  <Stat value={counts.trips} label="Active trips" />
                  {shownRiders && <Stat value={shownRiders.length} label="Riders" dot={RIDER_COLOR} />}
                </div>
                <Legend kinds={kinds} hasBusy={counts.onTrip > 0} hasTrips={counts.trips > 0} hasRiders={!!shownRiders?.length} />
                {demandHover && (
                  <div
                    className="pointer-events-none absolute z-20 rounded-lg bg-navy-900 px-2.5 py-1.5 text-xs text-white shadow-lg"
                    style={{ left: demandHover.x + 14, top: demandHover.y + 14 }}
                  >
                    <p className="font-semibold">
                      {demandHover.cell.multiplier > 1 ? `Surge ${demandHover.cell.multiplier.toFixed(2)}×` : "Busy"} · {demandHover.cell.level}
                    </p>
                    <p className="text-navy-300">
                      {demandHover.cell.requests} bookings · {demandHover.cell.freeDrivers} free drivers · ratio {demandHover.cell.ratio}
                    </p>
                  </div>
                )}
              </>
            }
          />
        </div>
      </Card>

      <Card className="flex max-h-[75vh] min-h-0 flex-col gap-0 overflow-hidden p-0 lg:max-h-none">
        <Tabs value={tab} onValueChange={(v) => setTab(v as Tab)} className="min-h-0 flex-1 gap-0">
          <div className="border-b p-3">
            <TabsList className="w-full">
              <TabsTrigger value="drivers">
                Drivers <Count n={counts.online} />
              </TabsTrigger>
              <TabsTrigger value="trips">
                Trips <Count n={counts.trips} tone={counts.searching > 0 ? "warning" : undefined} />
              </TabsTrigger>
              {canSeeRiders && (
                <TabsTrigger value="riders">
                  Riders <Count n={shownRiders?.length ?? 0} />
                </TabsTrigger>
              )}
              <TabsTrigger value="surge">
                Surge <Count n={surging.length} tone={surging.length > 0 ? "coral" : undefined} />
              </TabsTrigger>
            </TabsList>
          </div>

          <div ref={listRef} className="min-h-0 flex-1 overflow-y-auto">
            <TabsContent value="drivers">
              {shown.drivers.length === 0 ? (
                <EmptyState icon={RadarIcon} title={`Nobody online in ${scopeName}`} description="Drivers show up here when they go online in the app." />
              ) : (
                <ul className="divide-y">
                  {shown.drivers.map((d) => (
                    <Row
                      key={d.driverId}
                      pick={{ kind: "driver", id: d.driverId }}
                      isPicked={isPicked("driver", d.driverId)}
                      onShow={() => showOnMap({ kind: "driver", id: d.driverId }, [d.lat, d.lng])}
                      href={`/drivers/${d.driverId}`}
                      label={`Open ${d.name ?? "driver"}`}
                    >
                      <span className="size-2.5 shrink-0 rounded-full" style={{ background: VEHICLE_COLORS[d.vehicleKind] }} />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-navy-900">{d.name ?? "Driver"}</span>
                        <span className="block truncate text-xs text-muted-foreground">
                          {vehicleLabel(d.vehicleKind)} · {d.plate}
                        </span>
                      </span>
                      {d.activeTripId ? <Pill tone="coral">On trip</Pill> : <Pill tone="success">Free</Pill>}
                    </Row>
                  ))}
                </ul>
              )}
            </TabsContent>

            <TabsContent value="trips">
              {shown.trips.length === 0 ? (
                <EmptyState title={`No active trips in ${scopeName}`} description="Bookings show up here from the moment a rider books until the trip ends." />
              ) : (
                <ul className="divide-y">
                  {shown.trips.map((t) => (
                    <Row
                      key={t.id}
                      pick={{ kind: "trip", id: t.id }}
                      isPicked={isPicked("trip", t.id)}
                      onShow={() => showOnMap({ kind: "trip", id: t.id }, [t.pickupLat, t.pickupLng])}
                      href={`/trips/${t.id}`}
                      label={`Open trip ${shortId(t.id)}`}
                    >
                      <span className="min-w-0 flex-1 space-y-0.5">
                        <span className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold text-navy-900">#{shortId(t.id)}</span>
                          <StatusBadge status={t.status} />
                        </span>
                        <span className="block truncate text-xs text-navy-700">
                          {t.pickupName} → {t.dropName}
                        </span>
                        <span className="block text-xs text-muted-foreground">
                          {vehicleLabel(t.vehicleKind)} · {formatInr(t.fareTotal)} · {formatTime(t.createdAt)}
                          {t.status === "SEARCHING" && <span className="font-medium text-warning-text"> · searching {formatAgo(t.createdAt)}</span>}
                        </span>
                      </span>
                    </Row>
                  ))}
                </ul>
              )}
            </TabsContent>

            {canSeeRiders && (
              <TabsContent value="riders">
                {riderWindow === "off" ? (
                  <EmptyState icon={UsersIcon} title="Riders are hidden" description="Pick a time window for riders in the map toolbar to show them." />
                ) : (
                  <>
                    <p className="border-b bg-muted/40 px-4 py-2 text-xs text-muted-foreground">
                      Where each rider&apos;s app map last pointed (to about 110 m), {RIDER_WINDOW_LABEL[riderWindow]}. It updates every 15 s while
                      their app is open.
                    </p>
                    {!shownRiders || shownRiders.length === 0 ? (
                      <EmptyState
                        icon={UsersIcon}
                        title={`No riders in ${scopeName}`}
                        description={`Nobody has had the rider app open there in the ${RIDER_WINDOW_LABEL[riderWindow]}.`}
                      />
                    ) : (
                      <ul className="divide-y">
                        {shownRiders.map((r) => {
                          const fresh = riderFreshness(r.at);
                          return (
                            <Row
                              key={r.userId}
                              pick={{ kind: "rider", id: r.userId }}
                              isPicked={isPicked("rider", r.userId)}
                              onShow={() => showOnMap({ kind: "rider", id: r.userId }, [r.lat, r.lng])}
                              href={`/users/${r.userId}`}
                              label={`Open ${displayName(r)}`}
                            >
                              <span
                                className={cn("size-2.5 shrink-0 rounded-full", fresh === "now" && "ring-4 ring-blue-600/20")}
                                style={{ background: RIDER_COLOR, opacity: fresh === "now" ? 1 : fresh === "recent" ? 0.7 : 0.4 }}
                              />
                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-sm font-medium text-navy-900">{displayName(r)}</span>
                                <span className="block text-xs text-muted-foreground">
                                  Seen {formatSeen(r.at)} · {formatTime(r.at)}
                                </span>
                              </span>
                              {fresh === "now" && <Pill tone="blue">App open</Pill>}
                            </Row>
                          );
                        })}
                      </ul>
                    )}
                  </>
                )}
              </TabsContent>
            )}

            <TabsContent value="surge">
              <div className="flex items-center justify-between gap-2 border-b bg-muted/40 px-4 py-2 text-xs text-muted-foreground">
                <span>
                  Bookings vs free drivers per area, last {demand?.windowMin ?? "–"} min · computed {demand ? formatTime(demand.at) : "–"}
                </span>
                <Button variant="ghost" size="icon-sm" aria-label="Recompute demand now" onClick={() => void loadDemand(true)} disabled={isDemandLoading}>
                  {isDemandLoading ? <Loader2Icon className="animate-spin" /> : <RefreshCwIcon />}
                </Button>
              </div>
              {surging.length === 0 ? (
                <EmptyState
                  icon={RadarIcon}
                  title={`No surge in ${scopeName} right now`}
                  description={demandCells.some((c) => c.level === "busy") ? "Some areas are busy (amber on the map)." : "Fares are at their normal price there."}
                />
              ) : (
                <ul className="divide-y">
                  {surging.map((c) => (
                    <li key={c.cell}>
                      <button type="button" onClick={() => setFocus([c.lat, c.lng])} className="flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-muted/50">
                        <span className="size-2.5 shrink-0 rounded-full" style={{ background: demandColor(c) }} />
                        <span className="min-w-0 flex-1 text-xs text-navy-700">
                          {c.requests} bookings · {c.freeDrivers} free · ratio {c.ratio}
                          <span className="block font-mono text-[10px] text-muted-foreground">{c.cell}</span>
                        </span>
                        <span className="font-heading text-sm font-semibold text-coral-700 tabular-nums">{c.multiplier.toFixed(2)}×</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </TabsContent>
          </div>
        </Tabs>
      </Card>
    </div>
  );
}

/** One number on the map's summary card. */
function Stat({ value, label, dot, isAlert = false }: { value: number; label: string; dot?: string; isAlert?: boolean }) {
  return (
    <div className="shrink-0 px-3.5 py-2">
      <p className={cn("font-heading text-lg leading-6 font-semibold tabular-nums", isAlert ? "text-warning-text" : "text-navy-900")}>{value}</p>
      <p className="flex items-center gap-1 text-[11px] font-medium whitespace-nowrap text-muted-foreground">
        {dot && <span className="size-1.5 rounded-full" style={{ background: dot }} aria-hidden />}
        {label}
      </p>
    </div>
  );
}

/** What the dots and lines on the map mean (only what is on it now). Clear of Google's logo at the bottom left. */
function Legend({ kinds, hasBusy, hasTrips, hasRiders }: { kinds: VehicleKind[]; hasBusy: boolean; hasTrips: boolean; hasRiders: boolean }) {
  if (kinds.length === 0 && !hasTrips && !hasRiders) return null;
  return (
    <div className="pointer-events-none absolute bottom-8 left-3 z-10 flex max-w-[calc(100%-5rem)] flex-wrap gap-x-3 gap-y-1 rounded-lg bg-card/95 px-3 py-1.5 text-[11px] text-navy-700 shadow-md ring-1 ring-black/5 backdrop-blur">
      {kinds.map((k) => (
        <span key={k} className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-full ring-2 ring-white" style={{ background: VEHICLE_COLORS[k] }} /> {vehicleLabel(k)}
        </span>
      ))}
      {hasBusy && (
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-full border-2 border-coral-500" /> On a trip
        </span>
      )}
      {hasTrips && (
        <>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-[#16A34A]" /> Pickup
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3.5 border-t-2 border-dashed border-warning" /> Searching
          </span>
        </>
      )}
      {hasRiders && (
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-full ring-2 ring-white" style={{ background: RIDER_COLOR }} /> Rider
        </span>
      )}
    </div>
  );
}

function Count({ n, tone }: { n: number; tone?: "warning" | "coral" }) {
  return (
    <span
      className={cn(
        "rounded-full px-1.5 text-[11px] leading-4 font-semibold tabular-nums",
        tone === "warning" ? "bg-warning-tint text-warning-text" : tone === "coral" ? "bg-coral-100 text-coral-700" : "bg-muted text-muted-foreground",
      )}
    >
      {n}
    </span>
  );
}

function Pill({ tone, children }: { tone: "success" | "coral" | "blue"; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium",
        tone === "success" && "bg-success-tint text-success-text",
        tone === "coral" && "bg-coral-50 text-coral-700",
        tone === "blue" && "bg-blue-50 text-blue-700",
      )}
    >
      {children}
    </span>
  );
}

/** A list row: the row shows the item on the map; the chevron opens its page. */
function Row({
  pick,
  isPicked,
  onShow,
  href,
  label,
  children,
}: {
  pick: LivePick;
  isPicked: boolean;
  onShow: () => void;
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li
      data-pick={`${pick.kind}:${pick.id}`}
      className={cn("flex items-center transition-colors hover:bg-muted/50", isPicked && "bg-coral-50 shadow-[inset_3px_0_0_var(--color-coral-500)] hover:bg-coral-50")}
    >
      <button type="button" onClick={onShow} className="flex min-w-0 flex-1 items-center gap-3 py-2.5 pl-4 text-left">
        {children}
      </button>
      <Link href={href} aria-label={label} title={label} className="mx-1.5 rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-navy-900">
        <ChevronRightIcon className="size-4" />
      </Link>
    </li>
  );
}
