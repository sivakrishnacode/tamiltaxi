import { encodeLastLocation } from './last-location.js';
import { isQuiet, QUIET_AFTER_MS } from './quiet-drivers.js';

describe('isQuiet (online drivers whose app stopped)', () => {
  const now = Date.parse('2026-12-07T08:00:00Z');

  it('quiet once the last GPS fix is [QUIET_AFTER_MS] old, or there is none', () => {
    expect(isQuiet(encodeLastLocation(13.07, 80.26, now - 30_000), now)).toBe(false);
    expect(isQuiet(encodeLastLocation(13.07, 80.26, now - QUIET_AFTER_MS + 1000), now)).toBe(false);
    expect(isQuiet(encodeLastLocation(13.07, 80.26, now - QUIET_AFTER_MS), now)).toBe(true);
    expect(isQuiet(encodeLastLocation(13.07, 80.26, now - 2 * 86_400_000), now)).toBe(true);
    expect(isQuiet(null, now)).toBe(true);
    expect(isQuiet('garbage', now)).toBe(true);
  });
});
