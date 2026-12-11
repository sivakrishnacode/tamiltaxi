import { DriverStatus, type VehicleKind } from '../../generated/prisma/enums.js';
import { driverKindsFor, servedAs } from '../drivers/vehicle-match.js';

/**
 * Offering a ride by hand (admin trip page): staff see the drivers near a searching trip's pickup and send it to one
 * of them, e.g. after phoning them at low supply. One rule set for the list ("Offer this ride" or why not) and the
 * offer itself (DispatchService.offerByHand).
 */

/** Where a nearby driver stands with the trip, for the admin list. */
export type NearbyDriverState = 'FREE' | 'ON_TRIP' | 'OFFERED' | 'DECLINED' | 'EXCLUDED' | 'OFFLINE';

/** What dispatch knows about one driver and the trip (DispatchService.handOfferFacts). */
export interface HandOfferFacts {
  readonly status: DriverStatus;
  readonly isBlocked: boolean;
  /** Paused for too many cancellations. */
  readonly isPaused: boolean;
  /** The rider's own account (a driver booking in the passenger app). */
  readonly isOwnAccount: boolean;
  /** The ride is for women drivers only (Pink Taxi "only") and this driver's account doesn't say FEMALE. */
  readonly notWomanForWomenOnly: boolean;
  /** Their vehicle can take the trip ([servesTrip]). */
  readonly servesTrip: boolean;
  /** The app sends fixes (`driver:alive`). */
  readonly isOnline: boolean;
  /** On a trip (`driver:busy`). */
  readonly isBusy: boolean;
  /** Has this trip's request open now. */
  readonly hasOffer: boolean;
  /** Said no to this trip (may still be asked by hand: staff phoned them). */
  readonly declined: boolean;
  /** Dropped this trip after accepting: never offered it again. */
  readonly excluded: boolean;
  /** Requests open for them now, this trip's included. */
  readonly openOffers: number;
  readonly maxOpenOffers: number;
}

export interface HandOfferCheck {
  readonly state: NearbyDriverState;
  readonly canOffer: boolean;
  /** Why it can't be offered (null when it can). */
  readonly reason: string | null;
  /** The refusal is about now (offline, busy, the trip's state: 409) rather than who the driver is (400). */
  readonly isConflict: boolean;
}

/** Can a [driverKind] driver take a trip booked as [booked] with the [also] vehicles the rider added? */
export function servesTrip(driverKind: VehicleKind, booked: VehicleKind, also: readonly VehicleKind[]): boolean {
  return driverKindsFor(servedAs(driverKind, booked, also)).includes(driverKind);
}

function stateOf(f: HandOfferFacts): NearbyDriverState {
  if (f.hasOffer) return 'OFFERED';
  if (f.excluded) return 'EXCLUDED';
  if (f.isBusy) return 'ON_TRIP';
  if (!f.isOnline) return 'OFFLINE';
  if (f.declined) return 'DECLINED';
  return 'FREE';
}

/** The first rule [f] breaks: who the driver is (400) before what they are doing now (409). */
function refusalOf(f: HandOfferFacts): { reason: string; isConflict: boolean } | null {
  const no = (reason: string, isConflict = false) => ({ reason, isConflict });
  if (f.status !== DriverStatus.APPROVED) return no(`This driver is ${f.status.toLowerCase().replace('_', ' ')}, not approved`);
  if (f.isBlocked) return no("This driver's account is blocked");
  if (f.isPaused) return no('This driver is paused for too many cancellations');
  if (f.isOwnAccount) return no("This is the rider's own driver account");
  if (f.notWomanForWomenOnly) return no('This ride is for women drivers only');
  if (!f.servesTrip) return no("This driver's vehicle can't take this trip");
  if (f.excluded) return no('This driver dropped this trip earlier: it never goes back to them', true);
  if (f.hasOffer) return no('This driver already has this request', true);
  if (f.isBusy) return no('This driver is on another trip', true);
  if (!f.isOnline) return no('This driver is offline: ask them to go online first', true);
  const max = Math.max(1, f.maxOpenOffers);
  if (f.openOffers >= max) return no(`This driver already has ${max === 1 ? 'a request' : `${max} requests`} open`, true);
  return null;
}

/** The driver's state and whether staff may offer them the trip (a decline earlier doesn't stop it). */
export function handOfferCheck(f: HandOfferFacts): HandOfferCheck {
  const refusal = refusalOf(f);
  return { state: stateOf(f), canOffer: refusal === null, reason: refusal?.reason ?? null, isConflict: refusal?.isConflict ?? false };
}
