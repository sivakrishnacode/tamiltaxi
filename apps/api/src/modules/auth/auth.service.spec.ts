import { ForbiddenException, UnauthorizedException } from '@nestjs/common';
import type { JwtService } from '@nestjs/jwt';

import { hashPassword } from '../../core/auth/password.js';
import type { UserAccessService } from '../../core/auth/user-access.service.js';
import type { Env } from '../../core/config/env.js';
import type { PrismaService } from '../../core/prisma/prisma.service.js';
import { TooManyRequestsException } from '../../core/rate-limit/rate-limit.js';
import type { RedisService } from '../../core/redis/redis.service.js';
import { AdminLevel, Role } from '../../generated/prisma/enums.js';
import { ADMIN_MAX_FAILURES, ADMIN_TOKEN_TTL, AuthService, loginRole } from './auth.service.js';
import type { OtpService } from './otp.service.js';

describe('loginRole', () => {
  it('a phone code never gives ADMIN: an admin is a DRIVER in the driver app (with a profile), else a PASSENGER', () => {
    expect(loginRole({ app: 'driver', role: Role.ADMIN, hasDriver: true })).toBe(Role.DRIVER);
    expect(loginRole({ app: 'driver', role: Role.ADMIN, hasDriver: false })).toBe(Role.PASSENGER);
    expect(loginRole({ app: 'passenger', role: Role.ADMIN, hasDriver: true })).toBe(Role.PASSENGER);
    // Older clients name no app.
    expect(loginRole({ role: Role.ADMIN, hasDriver: false })).toBe(Role.PASSENGER);
    expect(loginRole({ role: Role.ADMIN, hasDriver: true })).toBe(Role.DRIVER);
  });

  it('drivers can sign in as passengers without changing their account role', () => {
    expect(loginRole({ app: 'passenger', role: Role.PASSENGER, hasDriver: false })).toBe(Role.PASSENGER);
    expect(loginRole({ app: 'passenger', role: Role.DRIVER, hasDriver: true })).toBe(Role.PASSENGER);
    expect(loginRole({ app: 'driver', role: Role.DRIVER, hasDriver: true })).toBe(Role.DRIVER);
    expect(loginRole({ role: Role.DRIVER, hasDriver: true })).toBe(Role.DRIVER);
  });
});

/** The Redis commands adminLogin uses, in memory (TTLs remembered, never counted down). */
function fakeRedis(): RedisService {
  const store = new Map<string, number>();
  const ttls = new Map<string, number>();
  const r = {
    get: async (k: string) => (store.has(k) ? String(store.get(k)) : null),
    ttl: async (k: string) => (store.has(k) ? (ttls.get(k) ?? -1) : -2),
    del: async (k: string) => Number(store.delete(k) && ttls.delete(k)),
    multi: () => {
      const ops: (() => number)[] = [];
      const chain = {
        incr: (k: string) => (ops.push(() => (store.set(k, (store.get(k) ?? 0) + 1), store.get(k)!)), chain),
        expire: (k: string, s: number) => (ops.push(() => (ttls.has(k) ? 0 : (ttls.set(k, s), 1))), chain),
        ttl: (k: string) => (ops.push(() => ttls.get(k) ?? -1), chain),
        exec: async () => ops.map((op) => [null, op()]),
      };
      return chain;
    },
  };
  return r as unknown as RedisService;
}

describe('AuthService.adminLogin', () => {
  const OWNER_PHONE = '+919000000001';
  let passwordHash: string;

  beforeAll(async () => {
    passwordHash = await hashPassword('right password');
  });

  /** A dozen password checks, each slow on purpose (~0.1 s here): CI's two cores, shared with every other file, need more than 5 s. */
  const SLOW_HASHES_MS = 30_000;

  function setup(user: Partial<{ role: Role; adminLevel: AdminLevel; isBlocked: boolean; deletedAt: Date | null; phone: string }> = {}) {
    const row = { id: 'u1', phone: '+919876543210', role: Role.ADMIN, adminLevel: AdminLevel.SUPPORT, isBlocked: false, blockedReason: null, deletedAt: null, driver: null, ...user };
    const update = vi.fn(async ({ data }: { data: object }) => ({ ...row, ...data }));
    const prisma = {
      adminLogin: { findUnique: vi.fn(async ({ where }: { where: { email: string } }) => (where.email === 'boss@example.com' ? { email: where.email, passwordHash, user: row } : null)) },
      user: { update },
    } as unknown as PrismaService;
    const jwt = { signAsync: vi.fn(async (p: object) => JSON.stringify(p)) } as unknown as JwtService;
    const access = { invalidate: vi.fn(async () => undefined) } as unknown as UserAccessService;
    const auth = new AuthService({} as OtpService, prisma, jwt, access, fakeRedis(), { adminPhones: [OWNER_PHONE] } as unknown as Env);
    return { auth, update, jwt };
  }

  it('signs an admin in with a 30-day ADMIN panel token; the email is matched in any case', async () => {
    const { auth, update, jwt } = setup();
    const res = await auth.adminLogin({ email: ' Boss@Example.com ', password: 'right password' });
    expect(JSON.parse(res.accessToken)).toEqual({ sub: 'u1', role: Role.ADMIN, app: 'admin' });
    expect(jwt.signAsync).toHaveBeenCalledWith(expect.anything(), { expiresIn: ADMIN_TOKEN_TTL });
    expect(update.mock.calls[0]![0].data).toEqual({ lastSignInAt: expect.any(Date) });
  });

  it('gives the same 401 for a wrong password, an unknown email and a non-admin', async () => {
    await expect(setup().auth.adminLogin({ email: 'boss@example.com', password: 'wrong password' })).rejects.toThrow(new UnauthorizedException('Wrong email or password'));
    await expect(setup().auth.adminLogin({ email: 'nobody@example.com', password: 'right password' })).rejects.toThrow(UnauthorizedException);
    await expect(setup({ role: Role.PASSENGER }).auth.adminLogin({ email: 'boss@example.com', password: 'right password' })).rejects.toThrow(UnauthorizedException);
    await expect(setup({ deletedAt: new Date() }).auth.adminLogin({ email: 'boss@example.com', password: 'right password' })).rejects.toThrow(UnauthorizedException);
  });

  it('refuses a blocked admin with the right password', async () => {
    await expect(setup({ isBlocked: true }).auth.adminLogin({ email: 'boss@example.com', password: 'right password' })).rejects.toThrow(ForbiddenException);
  });

  it('pauses an email after too many wrong passwords, even for the right one; others still sign in', async () => {
    const { auth } = setup();
    for (let i = 0; i < ADMIN_MAX_FAILURES; i++) await expect(auth.adminLogin({ email: 'boss@example.com', password: `guess ${i}` })).rejects.toThrow(UnauthorizedException);
    await expect(auth.adminLogin({ email: 'boss@example.com', password: 'right password' })).rejects.toThrow(TooManyRequestsException);
    await expect(auth.adminLogin({ email: 'nobody@example.com', password: 'x' })).rejects.toThrow(UnauthorizedException);
  }, SLOW_HASHES_MS);

  it('a right password clears the wrong tries before the pause', async () => {
    const { auth } = setup();
    for (let i = 0; i < ADMIN_MAX_FAILURES - 1; i++) await expect(auth.adminLogin({ email: 'boss@example.com', password: 'wrong' })).rejects.toThrow(UnauthorizedException);
    await auth.adminLogin({ email: 'boss@example.com', password: 'right password' });
    await expect(auth.adminLogin({ email: 'boss@example.com', password: 'wrong' })).rejects.toThrow(UnauthorizedException);
    await expect(auth.adminLogin({ email: 'boss@example.com', password: 'right password' })).resolves.toBeDefined();
  }, SLOW_HASHES_MS);

  it('an ADMIN_PHONES number always gets in as an owner, also after being made staff or a rider', async () => {
    const { auth, update } = setup({ phone: OWNER_PHONE, role: Role.PASSENGER, adminLevel: AdminLevel.SUPPORT });
    const res = await auth.adminLogin({ email: 'boss@example.com', password: 'right password' });
    expect(JSON.parse(res.accessToken).role).toBe(Role.ADMIN);
    expect(update.mock.calls[0]![0].data).toMatchObject({ role: Role.ADMIN, adminLevel: AdminLevel.OWNER });
  });
});
