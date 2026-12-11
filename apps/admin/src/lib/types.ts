import type { SafetyEvent, SosRecord } from "./safety";

// Response shapes of the Tamil Taxi admin API (apps/api/src/modules/admin, apps/api/prisma/schema.prisma).
// Dates arrive as ISO strings; money is whole rupees.

import type { CancelCode, CancelFault, CancelledBy } from "./cancel";

export type Role = "PASSENGER" | "DRIVER" | "ADMIN";
export type Gender = "FEMALE" | "MALE" | "PREFER_NOT_TO_SAY";
export type WorkType = "RIDES" | "DELIVERIES";
/**
 * Ride tiers (CAB is "Mini"), then goods (SCOOTY_PARCEL, "Parcel on Scooty", and AUTO_PARCEL, "Parcel on Auto", are
 * booking tiers, never a driver's vehicle: scooters, and autos and goods 3-wheelers, that take parcels).
 */
export type VehicleKind =
  | "BIKE"
  | "SCOOTY"
  | "AUTO"
  | "CAB"
  | "SEDAN"
  | "SUV"
  | "GOODS_BIKE"
  | "SCOOTY_PARCEL"
  | "AUTO_PARCEL"
  | "THREE_WHEELER"
  | "MINI_TRUCK"
  | "PICKUP"
  | "TRUCK";
export type DriverStatus = "PENDING" | "APPROVED" | "REJECTED" | "ON_HOLD";
export type KycDocType = "DRIVING_LICENCE" | "AADHAAR" | "VEHICLE_RC" | "INSURANCE" | "POLICE_VERIFICATION" | "SELFIE";
export type KycStatus = "NOT_UPLOADED" | "UNDER_REVIEW" | "VERIFIED" | "REJECTED";
/** Drivers' identity check by hand: the licence and Aadhaar verified by an admin, with the profile photo. */
export type IdentityStatus = "NOT_STARTED" | "IN_PROGRESS" | "IN_REVIEW" | "APPROVED" | "DECLINED";
/** LOCAL: priced by distance and time; RENTAL: a cab by the hour; OUTSTATION: a cab to another town. */
export type RideMode = "LOCAL" | "RENTAL" | "OUTSTATION";

/** House shifting (api fares/goods-modes.ts ShiftingDetails + ShiftingLines), stored as `Trip.shifting`. */
export interface ShiftingInfo {
  readonly homeSize: "FEW_ITEMS" | "ONE_RK" | "ONE_BHK" | "TWO_BHK" | "THREE_BHK";
  readonly between: boolean;
  readonly items: readonly { readonly name: string; readonly qty: number; readonly note?: string }[];
  readonly pickupFloor: number;
  readonly pickupLift: boolean;
  readonly dropFloor: number;
  readonly dropLift: boolean;
  readonly packing: "NONE" | "BASIC" | "FULL";
  readonly dismantlePieces: number;
  readonly unpack: boolean;
  readonly extraHelpers: number;
  readonly lines?: {
    readonly transport: number;
    readonly helperCount: number;
    readonly helpers: number;
    readonly stairs: number;
    readonly packing: number;
    readonly dismantle: number;
    readonly unpack: number;
    readonly weekend: number;
    readonly total: number;
  };
}
export type TripKind = "RIDE" | "PARCEL";
export type TripStatus =
  | "SCHEDULED"
  | "SEARCHING"
  | "NO_DRIVERS"
  | "DRIVER_ASSIGNED"
  | "DRIVER_ARRIVED"
  | "IN_PROGRESS"
  | "PICKED_UP"
  | "COMPLETED"
  | "DELIVERED"
  | "CANCELLED";
export type PaymentMode = "CASH" | "UPI";
export type ParcelPayer = "SENDER" | "RECEIVER";
export type TicketStatus = "OPEN" | "IN_PROGRESS" | "RESOLVED";
export type ZoneKind = "SURGE" | "DEMAND" | "NO_SERVICE" | "PICKUP_POINT";
export type AnnouncementAudience = "ALL" | "PASSENGER" | "DRIVER";

export const DRIVER_STATUSES: readonly DriverStatus[] = ["PENDING", "APPROVED", "REJECTED", "ON_HOLD"];
export const TICKET_STATUSES: readonly TicketStatus[] = ["OPEN", "IN_PROGRESS", "RESOLVED"];
/** The longest message to a ticket's user (the API's limit). */
export const TICKET_REPLY_MAX = 1000;
export const TRIP_KINDS: readonly TripKind[] = ["RIDE", "PARCEL"];
export const TRIP_STATUSES: readonly TripStatus[] = [
  "SCHEDULED",
  "SEARCHING",
  "NO_DRIVERS",
  "DRIVER_ASSIGNED",
  "DRIVER_ARRIVED",
  "IN_PROGRESS",
  "PICKED_UP",
  "COMPLETED",
  "DELIVERED",
  "CANCELLED",
];
export const VEHICLE_KINDS: readonly VehicleKind[] = [
  "BIKE",
  "SCOOTY",
  "AUTO",
  "CAB",
  "SEDAN",
  "SUV",
  "GOODS_BIKE",
  "SCOOTY_PARCEL",
  "AUTO_PARCEL",
  "THREE_WHEELER",
  "MINI_TRUCK",
  "PICKUP",
  "TRUCK",
];
/** What a driver can drive (every kind except the Parcel on Scooty and Parcel on Auto booking tiers). */
export const DRIVER_VEHICLE_KINDS: readonly VehicleKind[] = VEHICLE_KINDS.filter((k) => k !== "SCOOTY_PARCEL" && k !== "AUTO_PARCEL");
export const ROLES: readonly Role[] = ["PASSENGER", "DRIVER", "ADMIN"];
export const WORK_TYPES: readonly WorkType[] = ["RIDES", "DELIVERIES"];
export const KYC_STATUSES: readonly KycStatus[] = ["UNDER_REVIEW", "REJECTED", "NOT_UPLOADED", "VERIFIED"];
export const ZONE_KINDS: readonly ZoneKind[] = ["SURGE", "DEMAND", "NO_SERVICE", "PICKUP_POINT"];
export const AUDIENCES: readonly AnnouncementAudience[] = ["ALL", "PASSENGER", "DRIVER"];
/** Documents an admin reviews: RC and insurance from every driver, the licence and Aadhaar of the identity check by hand. */
export const KYC_DOC_TYPES: readonly KycDocType[] = ["VEHICLE_RC", "INSURANCE", "DRIVING_LICENCE", "AADHAAR"];
/** Always listed on a driver's page, uploaded or not. */
export const REQUIRED_DOC_TYPES: readonly KycDocType[] = ["VEHICLE_RC", "INSURANCE"];

/** A page of results (admin.types.ts). */
export interface Paged<T> {
  readonly items: T[];
  readonly total: number;
  readonly page: number;
  readonly pageSize: number;
}

export interface User {
  readonly id: string;
  readonly phone: string;
  readonly name: string | null;
  readonly email: string | null;
  readonly gender: Gender | null;
  readonly role: Role;
  /** ADMIN: OWNER (everything) or SUPPORT (staff with a role in Team; older APIs: absent). */
  readonly adminLevel?: "OWNER" | "SUPPORT";
  readonly adminCityIds?: readonly string[];
  readonly preferWomenDriver: boolean;
  readonly autoShareTrips: boolean;
  /** One ride OTP for every ride the person takes themselves (made at their first booking; null before). */
  readonly rideOtp?: string | null;
  readonly isBlocked?: boolean;
  readonly blockedReason?: string | null;
  readonly identityStatus?: IdentityStatus;
  readonly identityVerifiedAt?: string | null;
  /** The account was deleted: personal details wiped, phone is a "deleted:<id>" tombstone. */
  readonly deletedAt?: string | null;
  readonly createdAt: string;
  readonly updatedAt: string;
}

/** GET /admin/passengers item. */
export interface Passenger extends User {
  readonly _count: { readonly trips: number };
}

export interface KycDocument {
  readonly id: string;
  readonly driverId: string;
  readonly type: KycDocType;
  readonly status: KycStatus;
  readonly rejectReason: string | null;
  readonly fileUrl: string | null;
  /** Valid until ("2027-03-31T00:00:00.000Z"), entered when verifying; null = no date (older APIs: absent). */
  readonly expiresOn?: string | null;
  readonly updatedAt: string;
}

export interface DriverBase {
  readonly id: string;
  readonly userId: string;
  readonly workType: WorkType;
  readonly vehicleKind: VehicleKind;
  readonly vehicleModel: string;
  readonly vehicleColor: string;
  readonly plate: string;
  readonly upiId: string;
  readonly rating: number;
  readonly ridesCount: number;
  readonly status: DriverStatus;
  /** Home city (City.id); null until they first go online in a city (older APIs: absent). */
  readonly cityId?: string | null;
  readonly isOnline: boolean;
  /** Profile photo riders see (stored file; the admin opens it at /files/<name>). */
  readonly photoFile?: string | null;
  readonly photoUpdatedAt?: string | null;
  /** A new photo waiting for an admin. */
  readonly pendingPhotoFile?: string | null;
  readonly photoRejectReason?: string | null;
  readonly createdAt: string;
  readonly updatedAt: string;
  /** The driver's booking preferences; `shifting` / `helpers`: a goods-truck driver takes house shifting jobs. */
  readonly bookingPrefs?: { readonly shifting?: boolean; readonly helpers?: number; readonly parcels?: boolean } | null;
}

/** A driver with their user and documents. */
export interface Driver extends DriverBase {
  readonly user: User;
  readonly documents: KycDocument[];
}

/** GET /admin/drivers item: no UPI id; the user's name, phone, gender, identity and block flag. */
export interface DriverListItem extends Omit<DriverBase, "upiId"> {
  readonly ratingCount?: number;
  readonly blockedUntil?: string | null;
  readonly user: Pick<User, "id" | "name" | "phone" | "gender" | "identityStatus" | "isBlocked">;
  readonly documents: Pick<KycDocument, "id" | "type" | "status">[];
}

/** Why a driver was paused (API `DriverBlockReason`). */
export type DriverBlockReason = "CANCELLATION_RATE";

/** A temporary pause of a driver (too many cancellations); lifted early when [liftedAt] is set. */
export interface DriverBlock {
  readonly id: string;
  readonly driverId: string;
  readonly reason: DriverBlockReason;
  readonly fromAt: string;
  readonly untilAt: string;
  readonly liftedBy: string | null;
  readonly liftedAt: string | null;
  readonly details: { readonly cancelled?: number; readonly assigned?: number; readonly rate?: number } | null;
}

/** The driver's cancellation rate now (7 days, restarting after a pause; trips/driver-blocks.service.ts). */
export interface DriverCancelRate {
  readonly since: string;
  readonly cancelled: number;
  readonly assigned: number;
  readonly rate: number;
  readonly level: "OK" | "NUDGE" | "BLOCK";
  readonly blockedUntil: string | null;
  readonly minTrips: number;
  readonly nudgeAt: number;
  readonly blockAt: number;
}

/** GET /admin/drivers/:id/offer-stats: offers over the last 7 days, as dispatch ranking uses them. */
export interface DriverOfferStats {
  readonly days: number;
  readonly offered: number;
  readonly accepted: number;
  readonly declined: number;
  /** Let the offer run out. */
  readonly ignored: number;
  /** Cancelled after accepting, the driver's fault. */
  readonly cancelled: number;
  /** accepted ÷ answered offers (null without answers). */
  readonly acceptRate: number | null;
  /** Ranking uses the record from minOffers offers; below that the driver is neutral. */
  readonly isRanked: boolean;
  readonly minOffers: number;
}

/** A passenger's cancellations over the last 30 days (shown only; passengers are never blocked). */
export interface PassengerCancelRate {
  readonly since: string;
  readonly booked: number;
  readonly cancelled: number;
  readonly atFault: number;
  readonly rate: number;
  readonly faultRate: number;
}

// ---------------------------------------------------------------------------------------------------------------
// Driver approval (kyc/driver-approval.ts, admin-approvals.service.ts)

/** Approvals queue buckets. Pending drivers sit in one of ready / documents / identity / driver; photos is any driver. */
export type ApprovalStage = "ready" | "documents" | "identity" | "driver" | "photos";
export const APPROVAL_STAGES: readonly ApprovalStage[] = ["ready", "documents", "identity", "driver", "photos"];

/** One approval step: DONE, REVIEW (waiting for an admin), TODO (waiting for the driver), FAILED. */
export type CheckState = "DONE" | "REVIEW" | "TODO" | "FAILED";

export interface ApprovalChecklist {
  /** RC, insurance, then IDENTITY when the driver's app can upload the licence and Aadhaar (0.1.2 on). */
  readonly checks: readonly { readonly key: KycDocType | "IDENTITY"; readonly state: CheckState }[];
  readonly isReady: boolean;
  readonly isRejected: boolean;
}

/** GET /admin/approvals item. */
export interface ApprovalItem {
  readonly id: string;
  readonly userId: string;
  readonly status: DriverStatus;
  readonly workType: WorkType;
  readonly vehicleKind: VehicleKind;
  readonly vehicleModel: string;
  readonly plate: string;
  readonly photoFile: string | null;
  readonly pendingPhotoFile: string | null;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly user: { readonly id: string; readonly name: string | null; readonly phone: string; readonly gender: Gender | null; readonly identityStatus: IdentityStatus };
  readonly documents: Omit<KycDocument, "driverId">[];
  readonly checklist: ApprovalChecklist;
}

/** GET /admin/approvals. */
export interface ApprovalsPage extends Paged<ApprovalItem> {
  readonly stage: ApprovalStage;
  /** Drivers per bucket (without the search). */
  readonly counts: Record<ApprovalStage, number>;
  /** Setting driverAutoApprove: off = ready drivers wait for an admin. */
  readonly autoApprove: boolean;
  /** The identity check is one of the steps for a driver on this page. */
  readonly identityRequired: boolean;
}

export interface DriverDetail extends Driver {
  /** Documents + identity, as the Approvals queue shows them (newer APIs). */
  readonly checklist?: ApprovalChecklist;
  readonly identityRequired?: boolean;
  readonly trips: TripBase[];
  /** Pauses, newest first (up to 20), and the rate now. */
  readonly blocks?: DriverBlock[];
  readonly cancelRate?: DriverCancelRate;
  readonly blockedUntil?: string | null;
  readonly user: User;
  /** The newest GPS fix, also after going offline. */
  readonly lastLocation?: LastLocation | null;
}

/** Itemised quote stored on the trip (fare engine output). */
export interface FareBreakdown {
  readonly base: number;
  readonly distanceCharge: number;
  readonly timeCharge: number;
  readonly minFareTopUp: number;
  readonly subtotal: number;
  readonly multiplier?: number;
  readonly peakCharge: number;
  /** The autos' night fare applied: [peakCharge] is the night charge and [multiplier] the night one. */
  readonly night?: boolean;
  /** Waiting at the pickup past the free minutes (set when the ride starts; never surged). */
  readonly waitingCharge?: number;
  /** The waiting terms quoted with the fare. */
  readonly freeWaitMin?: number;
  readonly waitPerMin?: number;
  readonly waitMaxCharge?: number;
  /** The passenger's earlier cancellation fee, added to this completed ride (collected by its driver). */
  readonly previousCancellationFee?: number;
  /** What the rider added while nobody had taken the trip ("+₹20"); goes to the driver. */
  readonly extra?: number;
  readonly total: number;
  readonly distanceKm?: number;
  readonly durationMin?: number;
  readonly vehicleKind?: VehicleKind;
}

export interface TripBase {
  readonly id: string;
  readonly kind: TripKind;
  readonly status: TripStatus;
  readonly passengerId: string;
  readonly driverId: string | null;
  readonly vehicleKind: VehicleKind;
  readonly pickupName: string;
  readonly pickupAddr: string;
  readonly pickupLat: number;
  readonly pickupLng: number;
  readonly dropName: string;
  readonly dropAddr: string;
  readonly dropLat: number;
  readonly dropLng: number;
  readonly distanceKm: number;
  readonly durationMin: number;
  readonly fare: Partial<FareBreakdown> | null;
  readonly fareTotal: number;
  readonly otp: string;
  readonly paymentMode: PaymentMode;
  readonly parcel: Record<string, unknown> | null;
  readonly payer: ParcelPayer | null;
  /** Local, a rental (by the hour) or outstation (another town; goods too). */
  readonly rideMode?: RideMode;
  /** Booked for later: the pickup time (a house shift's slot start). */
  readonly scheduledAt?: string | null;
  readonly shifting?: ShiftingInfo | null;
  readonly rating: number | null;
  /** Free-text note with the cancel (older apps sent only this). */
  readonly cancelReason: string | null;
  /** Who cancelled (also SYSTEM on NO_DRIVERS), the reason code and when. */
  readonly cancelledBy?: CancelledBy | null;
  readonly cancelCode?: CancelCode | null;
  readonly cancelledAt?: string | null;
  /** Butterfly: women drivers first (PREFERRED) or only (ONLY). */
  readonly womenDriver?: "NONE" | "PREFERRED" | "ONLY";
  /** Booked for someone else ("Who's riding?"): the driver met and called this person. */
  readonly riderName?: string | null;
  readonly riderPhone?: string | null;
  readonly riderIsWoman?: boolean;
  /** Driver's distance from the pickup at "Arrived", and the reason given when outside the radius. */
  readonly arrivedDistanceM?: number | null;
  readonly arrivedFarReason?: string | null;
  /** Distance from the drop when the trip ended, and the reason when outside the radius. */
  readonly endDistanceM?: number | null;
  readonly endFarReason?: string | null;
  readonly createdAt: string;
  readonly assignedAt: string | null;
  readonly arrivedAt?: string | null;
  /** From then the driver may cancel as a passenger no-show. */
  readonly noShowAt?: string | null;
  /** Straight-line metres from the driver to the pickup at accept. */
  readonly acceptDistanceM?: number | null;
  /** Flagged for an admin: a trip timeout (still running far past its estimate) or the fare sanity checks at
   * completion (mock GPS, distance far from the quote with a stop outside its radius, no measurable distance). */
  readonly needsReview?: boolean;
  readonly reviewNote?: string | null;
  /** Recorded GPS path: metres driven on the ride (null when not measurable) and to the pickup. */
  readonly actualDistanceM?: number | null;
  readonly approachDistanceM?: number | null;
  /** The ride's path, Google-encoded (trip page only; not in the list). */
  readonly pathPolyline?: string | null;
  /** The quoted road route (from the booking's Routes call), Google-encoded; null without Google. Trip page only. */
  readonly routePolyline?: string | null;
  readonly gpsPoints?: number;
  readonly gpsMockCount?: number;
  readonly distanceCalcFailed?: boolean;
  /** Parcel only: the sender's photo of the parcel and the driver's proof of delivery (stored files). */
  readonly parcelPhotoFile?: string | null;
  readonly deliveryPhotoFile?: string | null;
  readonly reassignCount?: number;
  readonly startedAt: string | null;
  readonly endedAt: string | null;
}

/** GET /admin/trips item. */
export interface Trip extends TripBase {
  readonly passenger: User;
  readonly driver: (DriverBase & { readonly user: User }) | null;
  /** List only: the latest cancellation's verdict. */
  readonly cancellations?: readonly Pick<TripCancellation, "fault" | "faultRule" | "reassigned">[];
}

/** One cancel of a trip (a driver's cancel that sent it back to searching is kept here too). */
export interface TripCancellation {
  readonly id: string;
  readonly driverId: string | null;
  readonly by: CancelledBy;
  readonly code: CancelCode;
  readonly note: string | null;
  readonly fromStatus: TripStatus;
  readonly reassigned: boolean;
  /** fault === "DRIVER" (counted in the driver's cancellation rate). */
  readonly isDriverFault: boolean;
  /** Verdict from the signals, the rule that decided, and the signals (trips/cancel-fault.ts). */
  readonly fault?: CancelFault;
  readonly faultRule?: string | null;
  readonly signals?: Record<string, unknown> | null;
  readonly createdAt: string;
  readonly driver: { readonly id: string; readonly plate: string; readonly user: { readonly name: string | null } } | null;
}

/** GET /admin/trips/:id. */
export interface TripDetail extends Trip {
  readonly tickets: SupportTicketBase[];
  readonly cancellations?: TripCancellation[];
  /** Safety: SOS alerts and events (long stops, deviations, check-ins), newest first. */
  readonly sos?: SosRecord[];
  readonly safetyEvents?: SafetyEvent[];
}

/** How a dispatch offer ended; null while open. The SKIPPED_ ones were next in line but got nothing. */
export type TripOfferOutcome = "ACCEPTED" | "DECLINED" | "TIMED_OUT" | "RELEASED" | "CLOSED" | "SKIPPED_BUSY" | "SKIPPED_FULL";

/** One search round of a trip; identical rounds in a row are one row ([repeats], up to [lastAt]). */
export interface DispatchSearch {
  readonly id: string;
  readonly at: string;
  readonly lastAt: string;
  readonly repeats: number;
  readonly radiusKm: number;
  /** Online drivers of the trip's vehicles inside the radius. */
  readonly inRange: number;
  /** Left after drivers who said no, paused drivers, the rider's own account and booking preferences. */
  readonly eligible: number;
}

/** One driver the trip was offered to (or skipped). */
export interface DispatchOffer {
  readonly id: string;
  readonly driver: { readonly id: string; readonly name: string | null; readonly phone: string; readonly plate: string; readonly vehicleKind: VehicleKind };
  /** The admin who offered it by hand; null when dispatch did. */
  readonly byAdmin: { readonly id: string; readonly name: string | null } | null;
  readonly pickupKm: number | null;
  readonly pickupEtaMin: number | null;
  readonly offeredAt: string;
  readonly outcome: TripOfferOutcome | null;
  readonly answeredAt: string | null;
  /** Seconds from the offer to its end; null while open and for skips. */
  readonly answerSeconds: number | null;
}

/** GET /admin/trips/:id/dispatch: "Who got this ride", oldest first. */
export interface DispatchLog {
  readonly searches: DispatchSearch[];
  readonly offers: DispatchOffer[];
  readonly summary: {
    readonly firstSearchAt: string | null;
    /** When a driver first took it. */
    readonly acceptedAt: string | null;
    /** From the start of the search to the accept; without one, to the last thing logged. Null with no log. */
    readonly waitSeconds: number | null;
    /** Search rounds, repeats counted. */
    readonly searchRounds: number;
    /** Requests drivers got (skips not counted). */
    readonly offersSent: number;
    readonly byOutcome: Record<TripOfferOutcome | "OPEN", number>;
  };
}

/** Where a driver near the pickup stands with a searching trip. */
export type NearbyDriverState = "FREE" | "ON_TRIP" | "OFFERED" | "DECLINED" | "EXCLUDED" | "OFFLINE";

/** GET /admin/trips/:id/nearby-drivers item, nearest first. */
export interface NearbyDriver {
  readonly id: string;
  readonly name: string | null;
  readonly phone: string;
  readonly plate: string;
  readonly vehicleKind: VehicleKind;
  readonly distanceKm: number;
  readonly lastFixAt: string | null;
  readonly state: NearbyDriverState;
  /** Staff may send them the trip now; else [reason] says why not. */
  readonly canOffer: boolean;
  readonly reason: string | null;
}

export interface SupportTicketBase {
  readonly id: string;
  readonly userId: string;
  readonly tripId: string | null;
  readonly topic: string;
  readonly description: string;
  /** One photo the user added (stored file). */
  readonly attachmentFile?: string | null;
  readonly status: TicketStatus;
  /** The admin's message to the user (resolving it, say): pushed to them and shown on the ticket in their app. */
  readonly reply?: string | null;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export type DueStatus = "PENDING" | "APPLIED";
export const DUE_STATUSES: readonly DueStatus[] = ["PENDING", "APPLIED"];

/** GET /admin/cancellation-dues item: a passenger's cancellation fee owed to a driver (report only, no settlement). */
export interface CancellationDue {
  readonly id: string;
  readonly amount: number;
  readonly status: DueStatus;
  readonly createdAt: string;
  readonly appliedAt: string | null;
  readonly passenger: { readonly id: string; readonly name: string | null; readonly phone: string };
  readonly owedTo: { readonly id: string; readonly plate: string; readonly user: { readonly name: string | null; readonly phone: string } };
  /** The cancelled trip. */
  readonly trip: { readonly id: string; readonly createdAt: string; readonly cancelledAt: string | null; readonly pickupName: string };
  /** The ride whose fare collected it; its driver took the cash. */
  readonly appliedTrip: {
    readonly id: string;
    readonly endedAt: string | null;
    readonly driver: { readonly id: string; readonly plate: string; readonly user: { readonly name: string | null; readonly phone: string } } | null;
  } | null;
}

/** GET /admin/tickets item. */
export interface SupportTicket extends SupportTicketBase {
  readonly user: User;
  readonly trip: TripBase | null;
}

/** GET /admin/stats. */
export interface AdminStats {
  readonly drivers: {
    readonly total: number;
    readonly pending: number;
    readonly approved: number;
    readonly rejected: number;
    readonly onHold: number;
    readonly online: number;
  };
  readonly passengers: number;
  readonly trips: {
    readonly today: number;
    readonly active: number;
    readonly completedToday: number;
    readonly cancelledToday: number;
    /** Booked today and got no driver (older APIs: absent). */
    readonly missedToday?: number;
    readonly faresToday: number;
  };
  readonly openTickets: number;
  readonly tripsLast7Days: { readonly date: string; readonly count: number }[];
}

/** Trips of a city or zone (GET /admin/cities/:id/stats): today, the last 7 days, wait for a driver, drivers online now. */
export interface AreaStats {
  readonly bookedToday: number;
  readonly missedToday: number;
  readonly booked7d: number;
  readonly completed7d: number;
  readonly missed7d: number;
  readonly avgWaitMin: number | null;
  readonly onlineNow: number;
}

export interface CityStats extends AreaStats {
  readonly zones: readonly (AreaStats & { readonly zoneId: string })[];
}

/** One trip in GET /admin/missed: a rider who got no driver, to call back. */
export interface MissedTrip {
  readonly id: string;
  readonly kind: TripKind;
  readonly vehicleKind: VehicleKind;
  readonly status: TripStatus;
  readonly cancelCode: string | null;
  readonly pickupName: string;
  readonly dropName: string;
  readonly fareTotal: number;
  readonly createdAt: string;
  /** Minutes from the start of the search to the timeout or cancel. */
  readonly waitedMin: number | null;
  /** NO_DRIVER: the search ran out. GAVE_UP: cancelled while still searching. */
  readonly reason: "NO_DRIVER" | "GAVE_UP";
  /** The rider booked again within 3 hours and got a driver. */
  readonly gotRideLater: boolean;
  /** Booked for someone else: who rides. */
  readonly riderName: string | null;
  readonly riderPhone: string | null;
  readonly passenger: { readonly id: string; readonly name: string | null; readonly phone: string };
}

/** GET /admin/missed: trips that got no driver, by hour (IST), vehicle and pickup hexagon. */
export interface MissedSummary {
  readonly from: string;
  readonly to: string;
  readonly booked: number;
  readonly missed: number;
  readonly noDriver: number;
  readonly gaveUp: number;
  /** Median minutes riders waited before giving up. */
  readonly gaveUpAfterMin: number | null;
  readonly byHour: { readonly hour: number; readonly booked: number; readonly missed: number }[];
  readonly byVehicle: { readonly vehicleKind: VehicleKind; readonly booked: number; readonly missed: number }[];
  readonly areas: { readonly cell: string; readonly booked: number; readonly missed: number }[];
  readonly items: Paged<MissedTrip>;
}

/** Counted outside calls (API core/usage/usage.service.ts). */
export type UsageMetric =
  | "maps.autocomplete"
  | "maps.place_details"
  | "maps.geocode"
  | "maps.routes"
  | "maps.routes_pro"
  | "maps.matrix_elements"
  | "push.sent"
  | "push.failed";

/** GET /admin/system: Admin › System › Server health. Bytes, seconds; "server" is the API's machine (the EC2 host). */
export interface SystemHealth {
  readonly at: string;
  readonly server: {
    readonly uptimeSec: number;
    readonly cpus: number;
    readonly loadAvg: readonly number[];
    readonly memTotal: number;
    readonly memAvailable: number;
    readonly diskTotal: number | null;
    readonly diskFree: number | null;
  };
  readonly api: { readonly uptimeSec: number; readonly rss: number; readonly heapUsed: number; readonly node: string };
  readonly database: { readonly sizeBytes: number; readonly connections: number; readonly maxConnections: number };
  readonly redis: { readonly usedMemory: number; readonly keys: number };
  readonly usage: {
    readonly today: Readonly<Record<UsageMetric, number>>;
    readonly month: Readonly<Record<UsageMetric, number>>;
    readonly freePerMonth: Readonly<Partial<Record<UsageMetric, number>>>;
    readonly isMapsOn: boolean;
    readonly isPushOn: boolean;
  };
  readonly backup: {
    readonly dir: string | null;
    readonly count: number;
    readonly last: { readonly name: string; readonly at: string; readonly sizeBytes: number } | null;
    readonly error?: string;
  };
}

/** GET /admin/me: the signed-in admin's access (the sidebar, pages and buttons follow it). */
export interface AdminMe {
  readonly id: string;
  readonly name: string | null;
  readonly phone: string;
  /** Their panel sign-in email (null: none set yet). */
  readonly email: string | null;
  readonly adminLevel: "OWNER" | "SUPPORT";
  readonly role: { readonly id: string; readonly name: string } | null;
  readonly permissions: readonly string[];
  readonly cityIds: readonly string[];
  readonly cityScoped: boolean;
}

/** A staff role (Team › Roles). */
export interface StaffRole {
  readonly id: string;
  readonly name: string;
  readonly description: string | null;
  readonly permissions: readonly string[];
  readonly isCityScoped: boolean;
  readonly _count?: { readonly members: number };
}

/** One person on the team (Team › Staff). */
export interface StaffMember {
  readonly id: string;
  readonly name: string | null;
  readonly phone: string;
  /** Their panel sign-in email; null = they can't sign in until an owner sets one. */
  readonly email: string | null;
  readonly adminLevel: "OWNER" | "SUPPORT";
  readonly staffRole: { readonly id: string; readonly name: string; readonly isCityScoped: boolean } | null;
  readonly adminCityIds: readonly string[];
  readonly lastSignInAt: string | null;
  readonly isBlocked: boolean;
  /** In ADMIN_PHONES on the server: always an owner, removed only there. */
  readonly isServerOwner: boolean;
}

export interface StaffInput {
  readonly name?: string;
  /** Set or reset their panel sign-in (a first one needs both). */
  readonly email?: string;
  readonly password?: string;
  readonly level?: "OWNER" | "SUPPORT";
  readonly roleId?: string | null;
  readonly cityIds?: string[];
}

export interface StaffRoleInput {
  readonly name: string;
  readonly description: string | null;
  readonly permissions: string[];
  readonly isCityScoped: boolean;
}

/** POST /auth/admin/login. */
export interface LoginResult {
  readonly accessToken: string;
  readonly isNewUser: boolean;
  readonly user: User;
  readonly driverId?: string;
}

/** Error body from the API's AllExceptionsFilter. */
export interface ApiErrorBody {
  readonly statusCode: number;
  readonly error: string;
  readonly message: string | string[];
}

// ---------------------------------------------------------------------------------------------------------------
// Cities, zones, fares (admin-cities.controller.ts)

export interface Zone {
  readonly id: string;
  readonly cityId: string;
  readonly name: string;
  readonly kind: ZoneKind;
  readonly cells: string[];
  readonly surgeMultiplier: number;
  readonly color: string;
  readonly isActive: boolean;
  /** When it counts (IST): days (0 = Sunday; [] = every day), minutes [start, end) (null = all day), date range. */
  readonly days: readonly number[];
  readonly startMinute: number | null;
  readonly endMinute: number | null;
  readonly startsAt: string | null;
  readonly endsAt: string | null;
  /** SURGE: only these vehicles ([] = all). */
  readonly vehicleKinds: readonly VehicleKind[];
  /** NO_SERVICE: stops pickups / drops. */
  readonly blockPickups: boolean;
  readonly blockDrops: boolean;
  /** DEMAND / SURGE: push the city's offline drivers when riders there go unserved. */
  readonly nudgeDrivers: boolean;
  /** PICKUP_POINT: where riders and drivers meet ("Gate 2, P1 parking"). */
  readonly meetingPoint: string | null;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface City {
  readonly id: string;
  readonly name: string;
  readonly state: string;
  readonly centerLat: number;
  readonly centerLng: number;
  readonly h3Resolution: number;
  readonly serviceCells: string[];
  /** Google place ID of the city (its locality), for the maps' city boundary; null when Google has none. */
  readonly placeId: string | null;
  readonly isActive: boolean;
  readonly createdAt: string;
  readonly updatedAt: string;
}

/** GET /admin/cities item. */
export interface CityListItem extends City {
  readonly _count: { readonly zones: number };
}

export interface CityFareRule {
  readonly id: string;
  readonly cityId: string;
  readonly vehicleKind: VehicleKind;
  readonly base: number;
  readonly perKm: number;
  readonly perMin: number;
  readonly minFare: number;
  /** Waiting charge per started minute (null = the built-in rate). */
  readonly waitPerMin: number | null;
  readonly isActive: boolean;
  readonly updatedAt: string;
}

/** GET /admin/cities/:id. */
export interface CityDetail extends City {
  readonly zones: Zone[];
  readonly fareRules: CityFareRule[];
}

/** GET /admin/cities/:id/fares item: the city's override or the built-in default. */
export interface CityFare {
  readonly vehicleKind: VehicleKind;
  readonly base: number;
  readonly perKm: number;
  readonly perMin: number;
  readonly minFare: number;
  /** Waiting charge per started minute after the free minutes (the built-in rate when the city has none). */
  readonly waitPerMin: number;
  readonly isActive: boolean;
  readonly isDefault: boolean;
}

// ---------------------------------------------------------------------------------------------------------------
// Users and KYC queue (admin-users.controller.ts)

/** GET /admin/users item. */
export interface AdminUser extends User {
  readonly driver: { readonly id: string; readonly status: DriverStatus; readonly vehicleKind: VehicleKind; readonly plate: string } | null;
  readonly _count: { readonly trips: number; readonly tickets: number };
}

/** GET /admin/search (the Ctrl+K palette): a few of each. */
export interface SearchResults {
  readonly drivers: {
    readonly id: string;
    readonly userId: string;
    readonly plate: string;
    readonly vehicleKind: VehicleKind;
    readonly status: DriverStatus;
    readonly isOnline: boolean;
    readonly user: { readonly name: string | null; readonly phone: string };
  }[];
  /** Accounts without a driver profile (riders, admins). */
  readonly people: { readonly id: string; readonly name: string | null; readonly phone: string; readonly role: Role; readonly isBlocked: boolean }[];
  readonly trips: {
    readonly id: string;
    readonly status: TripStatus;
    readonly kind: TripKind;
    readonly pickupName: string;
    readonly dropName: string;
    readonly fareTotal: number;
    readonly createdAt: string;
  }[];
}

/** GET /admin/users/:id/notes item: an internal note, admin panel only. */
export interface AdminNote {
  readonly id: string;
  readonly body: string;
  readonly createdAt: string;
  readonly author: { readonly id: string; readonly name: string | null; readonly phone: string } | null;
}

/** GET /admin/users/:id/activity item: one admin change to this person, as a readable line. */
export interface ActivityEntry {
  readonly id: string;
  readonly at: string;
  readonly summary: string;
  readonly action: string;
  readonly actor: { readonly id: string; readonly name: string | null; readonly phone: string } | null;
}

/** PATCH /admin/drivers/:id/profile body. */
export interface DriverProfileInput {
  readonly vehicleKind?: VehicleKind;
  readonly workType?: WorkType;
  readonly vehicleModel?: string;
  readonly vehicleColor?: string;
  readonly plate?: string;
  readonly upiId?: string;
  /** Home city; null clears it. */
  readonly cityId?: string | null;
}

export type MessageApp = "DRIVER" | "PASSENGER" | "BOTH";

export interface EmergencyContact {
  readonly id: string;
  readonly userId: string;
  readonly name: string;
  readonly relation: string;
  readonly phone: string;
}

export interface SavedPlace {
  readonly id: string;
  readonly userId: string;
  readonly label: string;
  readonly kind: string;
  readonly name: string;
  readonly address: string;
  readonly lat: number;
  readonly lng: number;
  readonly note: string | null;
}

/**
 * Where an app last placed someone (API drivers/last-location.ts, kept 30 days): a driver's newest GPS fix, a rider's
 * map pin (their GPS unless they moved it, to ~110 m).
 */
export interface LastLocation {
  readonly lat: number;
  readonly lng: number;
  /** When it was recorded (ISO). */
  readonly at: string;
}

/** GET /admin/users/:id. */
export interface UserDetail extends User {
  readonly driver: (DriverBase & { readonly documents: KycDocument[] }) | null;
  readonly emergencyContacts: EmergencyContact[];
  readonly savedPlaces: SavedPlace[];
  readonly trips: TripBase[];
  readonly tickets: SupportTicketBase[];
  readonly cancelRate?: PassengerCancelRate;
  /** The rider app's last map pin (a driver's GPS is on the driver page only). */
  readonly lastLocation?: LastLocation | null;
}

/** GET /admin/kyc item. */
export interface KycQueueItem extends KycDocument {
  readonly driver: DriverBase & {
    readonly user: { readonly id: string; readonly name: string | null; readonly phone: string; readonly identityStatus?: IdentityStatus };
  };
}

// ---------------------------------------------------------------------------------------------------------------
// Live map, payments, announcements, settings, audit (admin-ops.controller.ts)

export interface LiveDriver {
  readonly driverId: string;
  readonly name: string | null;
  readonly vehicleKind: VehicleKind;
  readonly plate: string;
  readonly lat: number;
  readonly lng: number;
  readonly activeTripId: string | null;
}

export interface LiveTrip {
  readonly id: string;
  readonly kind: TripKind;
  readonly status: TripStatus;
  readonly vehicleKind: VehicleKind;
  readonly pickupName: string;
  readonly pickupLat: number;
  readonly pickupLng: number;
  readonly dropName: string;
  readonly dropLat: number;
  readonly dropLng: number;
  readonly fareTotal: number;
  readonly driverId: string | null;
  readonly createdAt: string;
}

/** GET /admin/live/riders item: where a rider's app map last pointed (rounded to ~110 m), and when. */
export interface LiveRider {
  readonly userId: string;
  readonly name: string | null;
  readonly phone: string;
  readonly lat: number;
  readonly lng: number;
  /** When the app last asked about this point (ISO). */
  readonly at: string;
}

/** GET /admin/live. */
export interface LiveData {
  readonly drivers: LiveDriver[];
  readonly trips: LiveTrip[];
}

export interface Announcement {
  readonly id: string;
  readonly audience: AnnouncementAudience;
  readonly title: string;
  readonly body: string;
  readonly cityId: string | null;
  readonly isActive: boolean;
  readonly startsAt: string;
  readonly endsAt: string | null;
  readonly createdAt: string;
}

/** Where a picture shows in the passenger app (6j). */
export type PromoPlacement = "SPLASH" | "BANNER";

/** GET /admin/promos: the passenger app's splash and Home banners (promos.service.ts). */
export interface Promo {
  readonly id: string;
  readonly placement: PromoPlacement;
  readonly title: string;
  /** Under the API: `/promos/<id>/image` (the panel shows it through `/promo-images/<id>`). */
  readonly imagePath: string;
  readonly linkUrl: string | null;
  readonly sortOrder: number;
  readonly isActive: boolean;
  readonly startsAt: string;
  readonly endsAt: string | null;
  readonly createdAt: string;
}

/** Reminder pushes: keys of GET/PUT /admin/settings edited on Engage › Automations (older APIs: absent). */
export interface ReminderSettings {
  /** "Didn't book": one push [searchReminderDelayMin] minutes after a fare check with no booking. */
  readonly searchReminderEnabled: boolean;
  readonly searchReminderDelayMin: number;
  /** "Usual trip": riders with the same trip at about the same time on [routineMinTrips]+ days, [routineLeadMin] minutes before. */
  readonly routineReminderEnabled: boolean;
  readonly routineMinTrips: number;
  readonly routineLeadMin: number;
  /** No reminder between these hours (IST), and at most [reminderDailyCap] per rider a day. */
  readonly reminderQuietStartHour: number;
  readonly reminderQuietEndHour: number;
  readonly reminderDailyCap: number;
}

export type ReminderKind = "SEARCH" | "ROUTINE";

/** Which reminder a message is for: "Didn't book" in town or outstation, or the usual trip. */
export type ReminderMessageKind = "SEARCH_LOCAL" | "SEARCH_OUTSTATION" | "ROUTINE";

/** GET /admin/reminder-messages item: one wording of a reminder ({name}, {drop}, {time}, {vehicle}), with 30 days' results. */
export interface ReminderMessage {
  readonly id: string;
  readonly kind: ReminderMessageKind;
  readonly title: string;
  readonly body: string;
  readonly isActive: boolean;
  readonly createdAt: string;
  readonly sent30d: number;
  /** Sends followed by a booking within an hour. */
  readonly booked30d: number;
}

/** Last 7 days of one reminder: pushes sent, and rides booked within an hour of one. */
export interface ReminderStats {
  readonly sent7d: number;
  readonly booked7d: number;
}

export interface ReminderLog {
  readonly id: string;
  readonly kind: ReminderKind;
  readonly userId: string;
  readonly userName: string | null;
  readonly phone: string;
  readonly title: string;
  readonly body: string;
  readonly sentAt: string;
  /** The rider booked within an hour of the push. */
  readonly booked: boolean;
}

/** GET /admin/automations. */
export interface AutomationsOverview {
  readonly search: ReminderStats;
  readonly routine: ReminderStats;
  readonly recent: ReminderLog[];
}

/** The passenger-app screen a campaign push opens. */
export type CampaignTarget = "HOME" | "OUTSTATION" | "RENTAL" | "PARCEL";
export type CampaignStatus = "SCHEDULED" | "SENT" | "CANCELLED";

/** GET /admin/campaigns item: a push to every rider, now or at [sendAt]. */
export interface Campaign {
  readonly id: string;
  readonly title: string;
  readonly body: string;
  readonly target: CampaignTarget;
  readonly sendAt: string;
  readonly status: CampaignStatus;
  readonly sentAt: string | null;
  readonly createdAt: string;
}

/** GET/PUT /admin/settings (settings.defaults.ts). */
export interface Settings {
  readonly currentMultiplier: number;
  readonly maxMultiplier: number;
  /** Autos' government night fare: the whole fare × this from start to end hour IST (1.0 = off). */
  readonly autoNightMultiplier: number;
  readonly autoNightStartHour: number;
  readonly autoNightEndHour: number;
  readonly searchRadiusKm: number;
  /** The search widens up to this while nobody accepts. */
  readonly maxSearchRadiusKm: number;
  /** Seconds to widen from searchRadiusKm to maxSearchRadiusKm. */
  readonly searchExpandSeconds: number;
  readonly offerSeconds: number;
  /** Drivers who see a request at the same time; the first to accept gets it. */
  readonly offerFanOut: number;
  /** Requests one driver can have open at once (stacked in the app). */
  readonly maxOpenOffers: number;
  readonly maxCandidates: number;
  /** A driver cancel before pickup sends the trip back to searching this many times. */
  readonly maxReassigns: number;
  /** Trip timeouts (trip-timeouts.ts): not moving, no-show wait, stuck trips, never-started cap. */
  readonly notMovingMinMin: number;
  readonly notMovingEtaFactor: number;
  readonly notMovingMinProgressM: number;
  readonly notMovingRecheckMin: number;
  readonly noShowWaitMin: number;
  /** Waiting charge: free minutes after "Arrived", then the vehicle's waitPerMin per started minute, up to the cap. */
  readonly freeWaitMin: number;
  readonly waitMaxCharge: number;
  /** Cancellation fee (off by default): owed after a passenger cancels once the driver arrived and waited. */
  readonly cancellationFeeEnabled: boolean;
  readonly cancellationFee: number;
  /** Driver cancellation rate (7 days): judged from minTrips assigned trips, nudge / pause thresholds, pause hours. */
  readonly cancelRateMinTrips: number;
  readonly cancelRateNudge: number;
  readonly cancelRateBlock: number;
  readonly cancelBlockHours: number;
  readonly cancelBlockRepeatHours: number;
  /** Dispatch ranking: eta × (1 + wAccept·(1 − accept) + wCancel·cancel) − idle bonus (up to a share of the ETA). */
  readonly rankEnabled: boolean;
  readonly rankWeightAccept: number;
  readonly rankWeightCancel: number;
  /** Cap on the record's penalty (0.5 → at most ETA × 1.5). */
  readonly rankMaxPenalty: number;
  readonly rankIdleMaxBoost: number;
  readonly rankIdleFullMin: number;
  readonly rankMinOffers: number;
  readonly stuckTripMinMin: number;
  readonly stuckDurationFactor: number;
  readonly pickupHardCapMin: number;
  /** Bookings are collected this long, then assigned together (dispatch batching). */
  readonly batchWindowMs: number;
  /** Rank candidate drivers by road ETA (Google Routes) instead of a straight-line estimate. */
  readonly useRoadEta: boolean;
  /** Live surge from demand vs free drivers per res-7 hexagon. */
  readonly dynamicSurgeEnabled: boolean;
  /** multiplier = 1 + sensitivity × (ratio − 1). */
  readonly surgeSensitivity: number;
  /** Minutes of bookings counted as current demand. */
  readonly demandWindowMin: number;
  /** Below this many requests in a hex there is no surge. */
  readonly surgeMinRequests: number;
  /** Learned hex-to-hex ETA is used once a pair has this many trips (0 = off). */
  readonly historicalEtaMinTrips: number;
  /** Safety: push every admin's phone on an SOS. */
  readonly sosAdminAlert: boolean;
  /** Stop during a ride: within stopRadiusM for stopMinutes (away from pickup and drop) → "Is everything OK?", once per stopDedupeMin. */
  readonly stopRadiusM: number;
  readonly stopMinutes: number;
  readonly stopDedupeMin: number;
  /** Route deviation (metres off the quoted route, 3 fixes in a row) and the night window in IST (start–end hour). */
  readonly deviationM: number;
  readonly nightStartHour: number;
  readonly nightEndHour: number;
  readonly supportPhone: string;
  /** On: approved as soon as every check passes. Off: ready drivers wait in Drivers › Approvals. */
  readonly driverAutoApprove: boolean;
}

/** Settings as returned by the API: the known keys plus anything newer (rendered in "Other"). */
export type SettingsRecord = Settings & Record<string, number | boolean | string>;

export interface AuditLog {
  readonly id: string;
  readonly actorId: string;
  readonly action: string;
  readonly entity: string;
  readonly entityId: string | null;
  readonly data: unknown;
  readonly createdAt: string;
}

/** Public GET /cities/:id/service-area. */
export interface ServiceArea {
  readonly id: string;
  readonly name: string;
  readonly resolution: number;
  readonly cells: string[];
  readonly zones: Pick<Zone, "id" | "name" | "kind" | "cells" | "surgeMultiplier" | "color">[];
}

// ---------------------------------------------------------------------------------------------------------------
// Heatmap (admin-heatmap.service.ts)

export type HeatmapMetric = "pickups" | "drops" | "unmet" | "fares";
export const HEATMAP_METRICS: readonly HeatmapMetric[] = ["pickups", "drops", "unmet", "fares"];

export interface HeatCell {
  readonly cell: string;
  readonly value: number;
  /** value / max, 0–1. */
  readonly intensity: number;
}

/** GET /admin/heatmap. */
export interface Heatmap {
  readonly metric: HeatmapMetric;
  readonly resolution: number;
  readonly total: number;
  readonly max: number;
  readonly from: string;
  readonly to: string;
  readonly cells: HeatCell[];
}

export interface HeatmapQuery {
  readonly metric?: HeatmapMetric;
  readonly from?: string;
  readonly to?: string;
  readonly kind?: TripKind;
  readonly vehicleKind?: VehicleKind;
  readonly hourFrom?: number;
  readonly hourTo?: number;
  readonly resolution?: number;
}

// ---------------------------------------------------------------------------------------------------------------
// Live demand / surge (geo/demand.service.ts) and learned travel speeds (geo/hex-stats.service.ts)

export type DemandLevel = "normal" | "busy" | "high";

export interface DemandCell {
  readonly cell: string;
  readonly lat: number;
  readonly lng: number;
  readonly requests: number;
  readonly freeDrivers: number;
  readonly ratio: number;
  /** Smoothed across ring-1 neighbours. */
  readonly multiplier: number;
  readonly level: DemandLevel;
}

/** GET /admin/demand. */
export interface DemandSnapshot {
  readonly at: string;
  readonly windowMin: number;
  readonly cells: DemandCell[];
}

export interface HexStatRow {
  readonly fromCell: string;
  readonly toCell: string;
  /** IST hour 0–23. */
  readonly hour: number;
  /** H3 resolution of both cells (9 street, 8 neighbourhood, 7 district). */
  readonly res: HexStatRes;
  readonly trips: number;
  readonly avgSpeedKmh: number;
  readonly avgDurationMin: number;
  readonly updatedAt?: string;
}

export const HEX_STAT_RES = [9, 8, 7] as const;
export type HexStatRes = (typeof HEX_STAT_RES)[number];

/** GET /admin/hex-stats?res=9|8|7. */
export interface HexStats {
  readonly res: HexStatRes;
  /** Rows at [res]. */
  readonly rows: number;
  readonly byRes: Record<HexStatRes, number>;
  readonly lastRun: string | null;
  readonly top: HexStatRow[];
  /** All rows at res: speed per IST hour. */
  readonly byHour: readonly { hour: number; speed: number; trips: number }[];
  /** Speed of trips leaving each hex (hour filter applies). */
  readonly areas: readonly { cell: string; speed: number; trips: number }[];
  readonly accuracy: EtaAccuracy;
}

export type EtaSource = "res9" | "res8" | "res7" | "all-day" | "fallback";

export interface EtaAccuracyStats {
  readonly trips: number;
  readonly maeMin: number;
  readonly mapePct: number;
  /** Mean (predicted − actual) minutes: positive = ETAs too long. */
  readonly biasMin: number;
}

/** Recent trips replayed through the learned speeds. */
export interface EtaAccuracy extends EtaAccuracyStats {
  readonly days: number;
  readonly sources: readonly (EtaAccuracyStats & { source: EtaSource })[];
}

export type HexStatsSort = "busiest" | "slowest" | "fastest";

// Up-front prices per city (api fares/pricing.ts) -------------------------------------------------------------------

export type CabTier = "CAB" | "SEDAN" | "SUV";
export const CAB_TIERS: readonly CabTier[] = ["CAB", "SEDAN", "SUV"];
export type GoodsTruck = "THREE_WHEELER" | "MINI_TRUCK" | "PICKUP" | "TRUCK";
export const GOODS_TRUCKS: readonly GoodsTruck[] = ["THREE_WHEELER", "MINI_TRUCK", "PICKUP", "TRUCK"];
export type HomeSize = "FEW_ITEMS" | "ONE_RK" | "ONE_BHK" | "TWO_BHK" | "THREE_BHK";
export const HOME_SIZES: readonly HomeSize[] = ["FEW_ITEMS", "ONE_RK", "ONE_BHK", "TWO_BHK", "THREE_BHK"];

export interface RentalPackage {
  readonly id: string;
  readonly hours: number;
  readonly km: number;
}

export type RentalPricing = Record<CabTier, { prices: number[]; extraKm: number; extraMin: number }>;
export type OutstationPricing = Record<
  CabTier,
  { oneWayPerKm: number; roundTripPerKm: number; allowancePerDay: number; oneWayMinKm: number; waitPerHour: number }
>;
export type GoodsOutstationPricing = Record<GoodsTruck, { perKm: number; minKm: number }>;
export interface ShiftingPricing {
  sizes: Record<HomeSize, { vehicle: GoodsTruck; helpers: number; packing: { BASIC: number; FULL: number }; unpack: number }>;
  helperCity: number;
  helperBetween: number;
  stairsPerFloor: number;
  dismantlePerPiece: number;
  weekendPct: number;
}

export interface ModePricing {
  rental: RentalPricing;
  outstation: OutstationPricing;
  goodsOutstation: GoodsOutstationPricing;
  shifting: ShiftingPricing;
}

export type PricingSection = keyof ModePricing;
export const PRICING_SECTIONS: readonly PricingSection[] = ["rental", "outstation", "goodsOutstation", "shifting"];

/** GET /admin/cities/:id/pricing: each section as it applies, and whether it is the built-in one. */
export interface CityPricing {
  readonly packages: readonly RentalPackage[];
  readonly sections: { readonly [S in PricingSection]: { readonly value: ModePricing[S]; readonly isDefault: boolean } };
}

