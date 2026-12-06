import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';

/** scrypt cost: N = 2^15, r = 8 (32 MiB, ~0.1 s on the t3.small). Stored with each hash, so it can be raised later. */
const COST = 32_768;
const KEY_BYTES = 32;

/** Admin passwords: at least 8 characters (the panel and the API check the same). */
export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 128;

function derive(password: string, salt: Buffer, cost: number): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(password.normalize('NFKC'), salt, KEY_BYTES, { N: cost, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }, (e, key) => (e ? reject(e) : resolve(key)));
  });
}

/** `scrypt$<N>$<salt>$<key>` (base64), with a fresh random salt. */
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const key = await derive(password, salt, COST);
  return `scrypt$${COST}$${salt.toString('base64')}$${key.toString('base64')}`;
}

let dummy: Promise<string> | undefined;

/**
 * True when [password] matches [stored]. With no stored hash (unknown email) it still does the same work against a
 * throwaway hash and answers false, so the answer time doesn't tell which emails have a login.
 */
export async function verifyPassword(password: string, stored: string | null | undefined): Promise<boolean> {
  const hash = stored ?? (await (dummy ??= hashPassword(randomBytes(16).toString('hex'))));
  const [kind, cost, salt, key] = hash.split('$');
  if (kind !== 'scrypt' || !cost || !salt || !key) return false;
  const expected = Buffer.from(key, 'base64');
  const actual = await derive(password, Buffer.from(salt, 'base64'), Number(cost));
  return !!stored && actual.length === expected.length && timingSafeEqual(actual, expected);
}
