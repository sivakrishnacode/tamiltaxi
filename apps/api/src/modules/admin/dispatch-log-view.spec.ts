import type { TripSearch } from '../../generated/prisma/client.js';
import type { TripOfferOutcome } from '../../generated/prisma/enums.js';
import { type DispatchOfferRow, dispatchLogView } from './dispatch-log-view.js';

/** 9:40:[s] pm IST on 11 Dec 2026. */
const at = (s: number): Date => new Date(Date.UTC(2026, 11, 11, 16, 10, s));

function search(id: string, from: number, to: number, repeats: number): TripSearch {
  return { id, tripId: 't1', at: at(from), lastAt: at(to), repeats, radiusKm: 5, inRange: 3, eligible: 2 };
}

function offer(id: string, driverId: string, from: number, outcome: TripOfferOutcome | null, to: number | null, byId: string | null = null): DispatchOfferRow {
  return {
    id,
    tripId: 't1',
    driverId,
    pickupKm: 1.2,
    pickupEtaMin: 4,
    offeredAt: at(from),
    outcome,
    answeredAt: to === null ? null : at(to),
    byId,
    driver: { id: driverId, plate: 'TN 37 AB 1234', vehicleKind: 'AUTO', user: { name: `Driver ${driverId}`, phone: '+919000000002' } },
  };
}

describe('dispatchLogView', () => {
  it('lists searches and offers oldest first, with the driver, who offered by hand and the seconds to answer', () => {
    const view = dispatchLogView({
      searchFrom: at(0),
      isSearching: false,
      searches: [search('s2', 20, 32, 4), search('s1', 2, 2, 1)],
      offers: [offer('o2', 'd2', 21, 'ACCEPTED', 27, 'a1'), offer('o1', 'd1', 3, 'DECLINED', 7)],
      admins: [{ id: 'a1', name: 'Kavya' }],
    });
    expect(view.searches.map((s) => s.id)).toEqual(['s1', 's2']);
    expect(view.offers.map((o) => o.id)).toEqual(['o1', 'o2']);
    expect(view.offers[0]).toMatchObject({ driver: { id: 'd1', name: 'Driver d1', phone: '+919000000002', plate: 'TN 37 AB 1234', vehicleKind: 'AUTO' }, byAdmin: null, answerSeconds: 4 });
    expect(view.offers[1]).toMatchObject({ byAdmin: { id: 'a1', name: 'Kavya' }, outcome: 'ACCEPTED', answerSeconds: 6 });
    expect(view.summary).toMatchObject({ firstSearchAt: at(2), acceptedAt: at(27), waitSeconds: 27, searchRounds: 5, offersSent: 2 });
    expect(view.summary.byOutcome).toMatchObject({ ACCEPTED: 1, DECLINED: 1, TIMED_OUT: 0, OPEN: 0 });
  });

  it('counts skips apart from the requests sent, and open offers as OPEN', () => {
    const view = dispatchLogView({
      searchFrom: at(0),
      isSearching: true,
      searches: [search('s1', 2, 40, 10)],
      offers: [offer('o1', 'd1', 3, 'SKIPPED_BUSY', null), offer('o2', 'd2', 3, 'TIMED_OUT', 18), offer('o3', 'd3', 30, null, null)],
      admins: [],
    });
    expect(view.offers[0].answerSeconds).toBeNull();
    expect(view.summary).toMatchObject({ acceptedAt: null, offersSent: 2, searchRounds: 10 });
    expect(view.summary.byOutcome).toMatchObject({ SKIPPED_BUSY: 1, TIMED_OUT: 1, OPEN: 1 });
    // No accept: the wait runs to the last thing logged (the last search round here).
    expect(view.summary.waitSeconds).toBe(40);
  });

  it('shows an offer the log left open as closed once the trip no longer searches', () => {
    const rows = { searchFrom: at(0), searches: [], offers: [offer('o1', 'd1', 3, 'ACCEPTED', 5), offer('o2', 'd2', 6, null, null)], admins: [] };
    expect(dispatchLogView({ ...rows, isSearching: false }).offers[1]).toMatchObject({ outcome: 'CLOSED', answerSeconds: null });
    expect(dispatchLogView({ ...rows, isSearching: false }).summary.byOutcome).toMatchObject({ CLOSED: 1, OPEN: 0 });
    expect(dispatchLogView({ ...rows, isSearching: true }).offers[1].outcome).toBeNull();
  });

  it('keeps an admin it cannot name (account gone) and is empty for a trip with no log', () => {
    const named = dispatchLogView({ searchFrom: at(0), isSearching: false, searches: [], offers: [offer('o1', 'd1', 3, null, null, 'gone')], admins: [] });
    expect(named.offers[0].byAdmin).toEqual({ id: 'gone', name: null });
    const empty = dispatchLogView({ searchFrom: at(0), isSearching: false, searches: [], offers: [], admins: [] });
    expect(empty).toMatchObject({ searches: [], offers: [], summary: { firstSearchAt: null, acceptedAt: null, waitSeconds: null, searchRounds: 0, offersSent: 0 } });
  });
});
