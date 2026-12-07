import { parseLastLocation } from './last-location.js';

/**
 * Drivers whose app stopped while online (killed, phone off, no signal) never tap Offline, so `Driver.isOnline` would
 * stay true for days. A sweep (admin/quiet-driver-sweep.service.ts) takes a driver offline once no GPS fix has
 * arrived for [QUIET_AFTER_MS] (the app sends one every 20 to 30 s while online, also standing still) and they have no
 * active trip. It leaves `driver:quiet:<id>`: if the app was only out of reach and its fixes come back, the GPS path
 * puts the driver back online (realtime/location-ingest.service.ts), since the app may never have heard it went offline.
 */
export const QUIET_AFTER_MS = 10 * 60_000;
export const QUIET_SWEEP_EVERY_MS = 2 * 60_000;
export const QUIET_SWEEP_JOB = 'drivers.quiet-sweep';
export const QUIET_SWEEP_ID = 'all';
/** How long a swept driver's fixes can still bring them back online. */
export const QUIET_MARK_TTL_S = 86_400;

export const quietMarkKey = (driverId: string): string => `driver:quiet:${driverId}`;

/** [lastFix]: the driver's `driver:lastfix` value (last-location.ts). True when there is none or it is too old. */
export function isQuiet(lastFix: string | null, now: number): boolean {
  const fix = parseLastLocation(lastFix);
  return !fix || now - Date.parse(fix.at) >= QUIET_AFTER_MS;
}
