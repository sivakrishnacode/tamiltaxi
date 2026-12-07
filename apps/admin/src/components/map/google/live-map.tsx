"use client";

import { useMap } from "@vis.gl/react-google-maps";
import { useEffect, useRef } from "react";

import { displayName, formatTime, vehicleLabel } from "@/lib/format";
import { cellsBounds } from "@/lib/hex";
import { formatSeen, RIDER_COLOR, riderFreshness } from "@/lib/live";
import type { DemandCell, HeatmapMetric, LiveData, LiveRider } from "@/lib/types";

import { SERVICE_AREA_EDGE, SERVICE_AREA_STYLE, VEHICLE_COLORS } from "../colors";
import { DemandLayer, type DemandHover } from "./demand-layer";
import { HeatOverlay } from "./heat-overlay";
import { HexLayer, HexOutline } from "./hex-layer";
import { TtMap } from "./tamiltaxi-map";

/** What a click on the map picked: a driver, a trip (its pickup) or a rider. */
export interface LivePick {
  readonly kind: "driver" | "trip" | "rider";
  readonly id: string;
}

/** A city to show: its service area when it has one, else its centre. The map moves there whenever this changes. */
export interface CityFocus {
  readonly center: google.maps.LatLngLiteral;
  readonly cells: readonly string[];
}

/** The latest [onPick] for map listeners that outlive a render. */
function usePickRef(onPick: ((p: LivePick) => void) | undefined) {
  const pick = useRef(onPick);
  useEffect(() => {
    pick.current = onPick;
  });
  return pick;
}

function listenForPicks(layer: google.maps.Data, pick: React.RefObject<((p: LivePick) => void) | undefined>) {
  return layer.addListener("click", (e: google.maps.Data.MouseEvent) => {
    const kind = e.feature.getProperty("kind") as LivePick["kind"] | undefined;
    const id = e.feature.getProperty("id") as string | undefined;
    if (kind && id) pick.current?.({ kind, id });
  });
}

function LiveLayers({
  data,
  focus,
  compact,
  fitLive,
  onPick,
}: {
  data: LiveData;
  focus: { lat: number; lng: number } | null;
  compact: boolean;
  fitLive: boolean;
  onPick?: (p: LivePick) => void;
}) {
  const map = useMap();
  const fitted = useRef(false);
  const pick = usePickRef(onPick);

  // Drivers (colour by vehicle, busy = coral ring) and pickups as Data points; trips as dashed polylines.
  useEffect(() => {
    if (!map) return;
    const points = new google.maps.Data({ map });
    points.setStyle((f) => {
      const isPickup = f.getProperty("kind") === "trip";
      const isBusy = f.getProperty("busy") === true;
      return {
        clickable: !compact,
        title: String(f.getProperty("title") ?? ""),
        zIndex: isPickup ? 5 : 10,
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          scale: isPickup ? 4 : compact ? 5 : 7,
          fillColor: String(f.getProperty("color")),
          fillOpacity: 1,
          strokeColor: isBusy ? "#F4511E" : "#FFFFFF",
          strokeWeight: isBusy ? 4 : 2,
        },
      };
    });
    for (const d of data.drivers) {
      points.add({
        geometry: { lat: d.lat, lng: d.lng },
        properties: {
          kind: "driver",
          id: d.driverId,
          color: VEHICLE_COLORS[d.vehicleKind] ?? "#1E293B",
          busy: !!d.activeTripId,
          title: `${d.name ?? "Driver"} · ${vehicleLabel(d.vehicleKind)} · ${d.plate}${d.activeTripId ? " · on a trip" : " · available"}`,
        },
      });
    }
    const lines = data.trips.map((t) => {
      points.add({ geometry: { lat: t.pickupLat, lng: t.pickupLng }, properties: { kind: "trip", id: t.id, color: "#16A34A", title: `Pickup: ${t.pickupName}` } });
      return new google.maps.Polyline({
        map,
        path: [
          { lat: t.pickupLat, lng: t.pickupLng },
          { lat: t.dropLat, lng: t.dropLng },
        ],
        strokeOpacity: 0,
        clickable: false,
        icons: [
          {
            icon: { path: "M 0,-1 0,1", strokeOpacity: 0.85, strokeColor: t.status === "SEARCHING" ? "#F59E0B" : "#334155", scale: 2.5 },
            offset: "0",
            repeat: "12px",
          },
        ],
      });
    });
    const click = listenForPicks(points, pick);
    return () => {
      click.remove();
      points.setMap(null);
      lines.forEach((l) => l.setMap(null));
    };
  }, [map, data, compact, pick]);

  // Fit once to whatever is live (maps without a city to show, like the dashboard card).
  useEffect(() => {
    if (!map || !fitLive || fitted.current) return;
    const pts = [
      ...data.drivers.map((d) => ({ lat: d.lat, lng: d.lng })),
      ...data.trips.flatMap((t) => [
        { lat: t.pickupLat, lng: t.pickupLng },
        { lat: t.dropLat, lng: t.dropLng },
      ]),
    ];
    if (pts.length === 0) return;
    fitted.current = true;
    if (pts.length === 1) {
      map.setCenter(pts[0]);
      map.setZoom(14);
      return;
    }
    const b = new google.maps.LatLngBounds();
    pts.forEach((p) => b.extend(p));
    map.fitBounds(b, 40);
  }, [map, data, fitLive]);

  useEffect(() => {
    if (!map || !focus) return;
    map.panTo(focus);
    if ((map.getZoom() ?? 0) < 14) map.setZoom(14);
  }, [map, focus]);

  return null;
}

/**
 * Riders whose app map was open lately: a blue dot, fainter as the pin gets older, with a halo while the app is most
 * likely still open. Under the drivers.
 */
function RiderLayer({ riders, onPick }: { riders: readonly LiveRider[]; onPick?: (p: LivePick) => void }) {
  const map = useMap();
  const pick = usePickRef(onPick);
  useEffect(() => {
    if (!map) return;
    const layer = new google.maps.Data({ map });
    layer.setStyle((f) => {
      const isHalo = f.getProperty("halo") === true;
      const fresh = f.getProperty("fresh");
      return {
        clickable: !isHalo,
        title: isHalo ? undefined : String(f.getProperty("title") ?? ""),
        zIndex: isHalo ? 1 : 3,
        icon: isHalo
          ? { path: google.maps.SymbolPath.CIRCLE, scale: 13, fillColor: RIDER_COLOR, fillOpacity: 0.16, strokeWeight: 0 }
          : {
              path: google.maps.SymbolPath.CIRCLE,
              scale: fresh === "now" ? 6 : 5,
              fillColor: RIDER_COLOR,
              fillOpacity: fresh === "now" ? 1 : fresh === "recent" ? 0.7 : 0.4,
              strokeColor: "#FFFFFF",
              strokeWeight: 2,
            },
      };
    });
    const now = Date.now();
    for (const r of riders) {
      const fresh = riderFreshness(r.at, now);
      const geometry = { lat: r.lat, lng: r.lng };
      if (fresh === "now") layer.add({ geometry, properties: { halo: true } });
      layer.add({
        geometry,
        properties: { kind: "rider", id: r.userId, fresh, title: `${displayName(r)} · seen ${formatSeen(r.at)} (${formatTime(r.at)})` },
      });
    }
    const click = listenForPicks(layer, pick);
    return () => {
      click.remove();
      layer.setMap(null);
    };
  }, [map, riders, pick]);
  return null;
}

/** Moves to [city] whenever it changes: fits its service area, or centres on it when it has none. */
function CityFit({ city }: { city: CityFocus }) {
  const map = useMap();
  useEffect(() => {
    if (!map) return;
    const b = cellsBounds(city.cells, { trim: true });
    if (b) {
      map.fitBounds(b, 32);
      return;
    }
    map.setCenter(city.center);
    map.setZoom(12);
  }, [map, city]);
  return null;
}

/** Online drivers and active trips on Google Maps; optional riders, service area, demand and heat layers. */
export function LiveMap({
  data,
  riders = null,
  areaCells = null,
  center,
  city = null,
  focus,
  compact = false,
  className,
  heat = null,
  demand = null,
  onDemandHover,
  onPick,
  overlay,
  boundaries,
}: {
  data: LiveData;
  /** Riders with the app open lately; null = layer off. */
  riders?: readonly LiveRider[] | null;
  /** Service area to wash and outline; null = none. */
  areaCells?: readonly string[] | null;
  center: [number, number];
  /** The city to show (the map moves there whenever it changes); without one the map fits once to the live data. */
  city?: CityFocus | null;
  focus?: [number, number] | null;
  compact?: boolean;
  className?: string;
  /** Optional demand-heat background (last 30 days). */
  heat?: HeatmapMetric | null;
  /** Demand vs supply hexes (res 7); null = layer off. */
  demand?: readonly DemandCell[] | null;
  onDemandHover?: (h: DemandHover | null) => void;
  /** A driver, trip pickup or rider was clicked. */
  onPick?: (p: LivePick) => void;
  overlay?: React.ReactNode;
  /** Google place IDs of the cities whose limits to outline. */
  boundaries?: readonly (string | null)[];
}) {
  return (
    <TtMap
      center={{ lat: center[0], lng: center[1] }}
      zoom={compact ? 11 : 12}
      className={className}
      options={compact ? { gestureHandling: "cooperative", zoomControl: false } : undefined}
      overlay={overlay}
      boundaries={boundaries}
    >
      {demand && <DemandLayer cells={demand} onHover={onDemandHover} />}
      {heat && <HeatOverlay metric={heat} opacity={0.45} />}
      {areaCells && areaCells.length > 0 && <HexLayer cells={areaCells} style={SERVICE_AREA_STYLE} />}
      {areaCells && areaCells.length > 0 && <HexOutline cells={areaCells} {...SERVICE_AREA_EDGE} />}
      {city && <CityFit city={city} />}
      {riders && <RiderLayer riders={riders} onPick={onPick} />}
      <LiveLayers data={data} focus={focus ? { lat: focus[0], lng: focus[1] } : null} compact={compact} fitLive={!city} onPick={onPick} />
    </TtMap>
  );
}
