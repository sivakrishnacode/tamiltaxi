import { HandIcon, MapPinnedIcon, PhoneIcon, RadarIcon, SearchIcon } from "lucide-react";
import Link from "next/link";

import { PlateBadge } from "@/components/common/status";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  NEARBY_STATE,
  dispatchHeadline,
  dispatchRows,
  formatClock,
  isSkip,
  offerOutcome,
  pickupLine,
  searchLine,
  type DispatchTone,
} from "@/lib/dispatch";
import { formatAgo, formatPhone, vehicleLabel } from "@/lib/format";
import type { DispatchLog, DispatchOffer, NearbyDriver, TripStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

import { OfferRideButton } from "./offer-ride-button";

const TONE: Record<DispatchTone, string> = {
  success: "bg-success-tint text-success-text",
  warning: "bg-warning-tint text-warning-text",
  error: "bg-error-tint text-error",
  brand: "bg-coral-50 text-coral-700",
  neutral: "bg-info-tint text-navy-700",
  muted: "bg-muted text-muted-foreground",
};

function Pill({ tone, title, children }: { tone: DispatchTone; title?: string; children: React.ReactNode }) {
  return (
    <span title={title} className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium whitespace-nowrap", TONE[tone])}>
      {children}
    </span>
  );
}

/** "Who got this ride": search rounds and offers in time order, with how each offer ended. [log] null: it didn't load. */
export function DispatchLogCard({ log, status, className }: { log: DispatchLog | null; status: TripStatus; className?: string }) {
  const headline = log && dispatchHeadline(log, status);
  const rows = log ? dispatchRows(log) : [];
  return (
    <Card id="dispatch" className={cn("scroll-mt-20", className)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-semibold">
          <RadarIcon className="size-4 text-coral-600" /> Who got this ride
        </CardTitle>
        <CardDescription>Every search for a driver and every driver offered the trip, oldest first.</CardDescription>
        {headline && (
          <CardAction>
            <Pill tone={headline.tone}>{headline.text}</Pill>
          </CardAction>
        )}
      </CardHeader>
      <CardContent>
        {!log ? (
          <p className="text-sm text-muted-foreground">The dispatch log couldn&apos;t be loaded. Refresh to try again.</p>
        ) : rows.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            {status === "SCHEDULED"
              ? "Nothing yet: the search for a driver starts at the trip's time."
              : "Nothing logged: this trip was booked before the dispatch log started, or never searched for a driver."}
          </p>
        ) : (
          <ol className="max-h-[28rem] divide-y overflow-y-auto pr-1">
            {rows.map((r) =>
              r.kind === "search" ? (
                <li key={r.search.id} className="flex items-start gap-3 py-2 text-xs text-muted-foreground">
                  <span className="w-[5.5rem] shrink-0 tabular-nums">{formatClock(r.at)}</span>
                  <span className="flex items-center gap-1.5">
                    <SearchIcon className="size-3.5 shrink-0" aria-hidden /> {searchLine(r.search)}
                  </span>
                </li>
              ) : (
                <OfferRow key={r.offer.id} offer={r.offer} />
              ),
            )}
          </ol>
        )}
      </CardContent>
    </Card>
  );
}

function OfferRow({ offer: o }: { offer: DispatchOffer }) {
  const outcome = offerOutcome(o);
  const skipped = isSkip(o);
  const pickup = pickupLine(o);
  return (
    <li className={cn("flex items-start gap-3 py-2.5", skipped && "opacity-70")}>
      <span className="w-[5.5rem] shrink-0 pt-0.5 text-xs text-muted-foreground tabular-nums">{formatClock(o.offeredAt)}</span>
      <div className="flex min-w-0 flex-1 flex-wrap items-start justify-between gap-x-3 gap-y-1">
        <div className="min-w-0 space-y-1">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
            <Link href={`/drivers/${o.driver.id}`} className={cn("font-medium hover:text-coral-600 hover:underline", skipped ? "text-navy-700" : "text-navy-900")}>
              {o.driver.name ?? "Driver"}
            </Link>
            <PlateBadge plate={o.driver.plate} />
            <span className="text-xs text-muted-foreground">{vehicleLabel(o.driver.vehicleKind)}</span>
          </p>
          {(pickup || o.byAdmin) && (
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
              {pickup}
              {o.byAdmin && (
                <span className="inline-flex items-center gap-1 rounded-full bg-info-tint px-2 py-0.5 text-[11px] font-medium text-navy-700">
                  <HandIcon className="size-3" aria-hidden /> Offered by hand by {o.byAdmin.name ?? "an admin"}
                </span>
              )}
            </p>
          )}
          {skipped && outcome.hint && <p className="text-xs text-muted-foreground">{outcome.hint}</p>}
        </div>
        <Pill tone={outcome.tone} title={skipped ? undefined : (outcome.hint ?? undefined)}>
          {outcome.label}
        </Pill>
      </div>
    </li>
  );
}

/**
 * "Drivers near the pickup" on a searching (or scheduled) trip: nearest first, where each stands, a call link and, for
 * admins who may manage trips, "Offer this ride" for those who can take it now.
 */
export function NearbyDriversCard({
  tripId,
  drivers,
  isScheduled,
  canManage,
}: {
  tripId: string;
  drivers: NearbyDriver[] | null;
  isScheduled: boolean;
  canManage: boolean;
}) {
  return (
    <Card className="gap-0 py-0 lg:col-span-3">
      <CardHeader className="border-b py-4">
        <CardTitle className="flex items-center gap-2 font-semibold">
          <MapPinnedIcon className="size-4 text-coral-600" /> Drivers near the pickup
          {drivers && drivers.length > 0 && <span className="text-sm font-normal text-muted-foreground">({drivers.length})</span>}
        </CardTitle>
        <CardDescription>
          {isScheduled
            ? "Booked for later: offers start when the search starts. Until then you can call a driver to plan it."
            : "This trip's vehicles within the widest search radius, nearest first. “Offer this ride” sends them the request now, like dispatch does."}
        </CardDescription>
      </CardHeader>
      {!drivers ? (
        <p className="px-4 py-4 text-sm text-muted-foreground">The drivers near the pickup couldn&apos;t be loaded. Refresh to try again.</p>
      ) : drivers.length === 0 ? (
        <p className="px-4 py-4 text-sm text-muted-foreground">No driver of this trip&apos;s vehicles has been near the pickup in the last day.</p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40 hover:bg-muted/40">
              <TableHead className="pl-4">Driver</TableHead>
              <TableHead>Vehicle</TableHead>
              <TableHead className="text-right">Away</TableHead>
              <TableHead>Now</TableHead>
              <TableHead className="pr-4">
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {drivers.map((d) => {
              const state = NEARBY_STATE[d.state];
              const note =
                d.state === "OFFLINE" && d.lastFixAt
                  ? seenAgo(d.lastFixAt)
                  : !d.canOffer && !isScheduled && (d.state === "FREE" || d.state === "DECLINED" || d.state === "EXCLUDED")
                    ? d.reason
                    : null;
              return (
                <TableRow key={d.id}>
                  <TableCell className="pl-4">
                    <Link href={`/drivers/${d.id}`} className="font-medium text-navy-900 hover:text-coral-600 hover:underline">
                      {d.name ?? "Driver"}
                    </Link>
                    <span className="mt-0.5 block text-xs whitespace-nowrap text-muted-foreground">{formatPhone(d.phone)}</span>
                  </TableCell>
                  <TableCell className="whitespace-nowrap">
                    <PlateBadge plate={d.plate} />
                    <span className="mt-0.5 block text-xs text-muted-foreground">{vehicleLabel(d.vehicleKind)}</span>
                  </TableCell>
                  <TableCell className="text-right whitespace-nowrap tabular-nums">{d.distanceKm.toFixed(1)} km</TableCell>
                  <TableCell className="max-w-64 whitespace-normal">
                    <Pill tone={state.tone} title={d.reason ?? undefined}>
                      {state.label}
                    </Pill>
                    {note && <span className="mt-1 block text-xs text-muted-foreground">{note}</span>}
                  </TableCell>
                  <TableCell className="pr-4">
                    <div className="flex justify-end gap-2">
                      <Button asChild size="sm" variant="outline">
                        <a href={`tel:${d.phone}`} aria-label={`Call ${d.name ?? "the driver"}`}>
                          <PhoneIcon /> Call
                        </a>
                      </Button>
                      {canManage && d.canOffer && <OfferRideButton tripId={tripId} driverId={d.id} driverName={d.name ?? "Driver"} />}
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      )}
    </Card>
  );
}

function seenAgo(at: string): string {
  const ago = formatAgo(at);
  return ago === "just now" ? "Seen just now" : `Seen ${ago} ago`;
}
