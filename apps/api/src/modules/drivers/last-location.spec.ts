import { driverLastFixKey, driversNotFar, encodeLastLocation, parseLastLocation, riderLastPinKey, RIDERS_SEEN_KEY, RIDERS_SEEN_MAX, ridersSeen } from './last-location.js';

describe('last location', () => {
  it('round-trips a position and its time', () => {
    const at = Date.UTC(2026, 10, 9, 6, 10);
    expect(parseLastLocation(encodeLastLocation(11.0168, 76.9558, at))).toEqual({ lat: 11.0168, lng: 76.9558, at: '2026-11-09T06:10:00.000Z' });
  });

  it('reads nothing from a missing or malformed value', () => {
    for (const raw of [null, undefined, '', '11.01,76.95', 'a,b,c', '11.01,,1800000000000']) expect(parseLastLocation(raw)).toBeNull();
  });

  it('keeps drivers and riders apart', () => {
    expect(driverLastFixKey('d1')).toBe('driver:lastfix:d1');
    expect(riderLastPinKey('u1')).toBe('rider:lastpin:u1');
  });
});

describe('driversNotFar', () => {
  // A zone in Tambaram (Chennai), about 1 km across.
  const zone = { low: { lat: 12.92, lng: 80.11 }, high: { lat: 12.93, lng: 80.12 } };
  const fixes: Record<string, string> = {
    [driverLastFixKey('near')]: encodeLastLocation(12.98, 80.15, 0), // Pallavaram, ~6 km
    [driverLastFixKey('far')]: encodeLastLocation(13.21, 80.32, 0), // Ennore, ~35 km
  };
  const redis = { mget: async (...keys: string[]) => keys.map((k) => fixes[k] ?? null) };

  it('leaves out drivers last seen beyond the reach; keeps the near and the never seen', async () => {
    expect(await driversNotFar(redis, ['near', 'far', 'unknown'], zone, 15)).toEqual(['near', 'unknown']);
  });

  it('asks Redis nothing for no drivers', async () => {
    expect(await driversNotFar({ mget: () => Promise.reject(new Error('no keys')) }, [], zone, 15)).toEqual([]);
  });
});

describe('ridersSeen', () => {
  const now = Date.UTC(2026, 11, 7, 13, 0);
  const min = 60_000;
  // The index (score: when the pin was written) and the pins; 'gone' lost its pin (expired or deleted).
  const seen: Record<string, number> = { fresh: now - 2 * min, hour: now - 50 * min, old: now - 3 * 60 * min, gone: now - min };
  const pins: Record<string, string> = {
    [riderLastPinKey('fresh')]: encodeLastLocation(11.01, 76.95, now - 2 * min),
    [riderLastPinKey('hour')]: encodeLastLocation(11.02, 76.96, now - 50 * min),
    [riderLastPinKey('old')]: encodeLastLocation(11.03, 76.97, now - 3 * 60 * min),
  };
  const asked: unknown[][] = [];
  const redis = {
    zrevrangebyscore: async (key: string, max: string, since: number, limit: 'LIMIT', offset: number, count: number) => {
      asked.push([key, max, since, limit, offset, count]);
      return Object.entries(seen)
        .filter(([, at]) => at >= since)
        .sort((a, b) => b[1] - a[1])
        .map(([id]) => id);
    },
    mget: async (...keys: string[]) => keys.map((k) => pins[k] ?? null),
  };

  it('lists riders seen in the window, newest first, with where and when; leaves out those whose pin is gone', async () => {
    expect(await ridersSeen(redis, 60, now)).toEqual([
      { userId: 'fresh', lat: 11.01, lng: 76.95, at: new Date(now - 2 * min).toISOString() },
      { userId: 'hour', lat: 11.02, lng: 76.96, at: new Date(now - 50 * min).toISOString() },
    ]);
    expect(asked.at(-1)).toEqual([RIDERS_SEEN_KEY, '+inf', now - 60 * min, 'LIMIT', 0, RIDERS_SEEN_MAX]);
  });

  it('keeps the window between a minute and a day', async () => {
    await ridersSeen(redis, 0, now);
    expect(asked.at(-1)?.[2]).toBe(now - min);
    await ridersSeen(redis, Number.NaN, now);
    expect(asked.at(-1)?.[2]).toBe(now - min);
    await ridersSeen(redis, 7 * 24 * 60, now);
    expect(asked.at(-1)?.[2]).toBe(now - 24 * 60 * min);
  });

  it('asks for no pins when nobody was seen', async () => {
    expect(await ridersSeen({ zrevrangebyscore: async () => [], mget: () => Promise.reject(new Error('no keys')) }, 15, now)).toEqual([]);
  });
});
