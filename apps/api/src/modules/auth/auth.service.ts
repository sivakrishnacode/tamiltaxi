import { ForbiddenException, Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

import type { JwtPayload } from '../../core/auth/auth-user.js';
import { verifyPassword } from '../../core/auth/password.js';
import { UserAccessService } from '../../core/auth/user-access.service.js';
import type { Env } from '../../core/config/env.js';
import { ENV } from '../../core/config/env.token.js';
import { PrismaService } from '../../core/prisma/prisma.service.js';
import { countHit, TooManyRequestsException } from '../../core/rate-limit/rate-limit.js';
import { RedisService } from '../../core/redis/redis.service.js';
import type { User } from '../../generated/prisma/client.js';
import { AdminLevel, Role } from '../../generated/prisma/enums.js';
import type { LoginApp } from './dto/verify-otp.dto.js';
import { OtpService } from './otp.service.js';

/** Result of a successful OTP login. */
export interface LoginResult {
  readonly accessToken: string;
  readonly isNewUser: boolean;
  readonly user: User;
  readonly driverId?: string;
}

/**
 * The role a phone-code login's token carries: never ADMIN (admins sign in to the panel with email and password,
 * [AuthService.adminLogin]). An admin signing in to the driver app is their DRIVER self (with a driver profile; else a
 * PASSENGER, who can register one). Every passenger-app login acts as PASSENGER, including registered drivers.
 */
export function loginRole(p: { app?: LoginApp; role: Role; hasDriver: boolean }): Role {
  if (p.app === 'passenger') return Role.PASSENGER;
  if (p.role !== Role.ADMIN) return p.role;
  return p.hasDriver ? Role.DRIVER : Role.PASSENGER;
}

/** Wrong passwords for one admin email: more than this in [ADMIN_FAIL_WINDOW_S] pauses that email's sign-in. */
export const ADMIN_MAX_FAILURES = 10;
const ADMIN_FAIL_WINDOW_S = 900;
/** The fixed-window counter [countHit] keeps under `rl:<key>`. */
const adminFailKey = (email: string): string => `admin-login-fail:${email}`;
/** Admin panel sign-ins stay short; the apps' last JWT_EXPIRES_IN (a year), as their sign-ins cost a code. */
export const ADMIN_TOKEN_TTL = '30d';

/** Phone + OTP sign-in for both apps, email + password for the admin panel; issues JWTs. */
@Injectable()
export class AuthService {
  constructor(
    private readonly otp: OtpService,
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly access: UserAccessService,
    private readonly redis: RedisService,
    @Inject(ENV) private readonly env: Env,
  ) {}

  static normalise(phone: string): string {
    return `+91${phone.replace(/^\+91/, '')}`;
  }

  async verify(params: { phone: string; code: string; app?: LoginApp }): Promise<LoginResult> {
    const phone = AuthService.normalise(params.phone);
    if (!(await this.otp.verify(phone, params.code))) throw new UnauthorizedException('Incorrect OTP');
    const existing = await this.prisma.user.findUnique({ where: { phone }, include: { driver: true } });
    if (existing?.isBlocked) throw new ForbiddenException(existing.blockedReason ?? 'Your account is blocked. Contact support.');
    const created = existing ?? (await this.prisma.user.create({ data: { phone }, include: { driver: true } }));
    const role = loginRole({ app: params.app, role: created.role, hasDriver: !!created.driver });
    const user = await this.prisma.user.update({ where: { id: created.id }, data: { lastSignInAt: new Date() }, include: { driver: true } });
    // A passenger token never acts as the account's driver profile.
    const driverId = role === Role.PASSENGER ? undefined : user.driver?.id;
    const accessToken = await this.issueToken({ sub: user.id, role, driverId, app: params.app });
    return { accessToken, isNewUser: !existing || !existing.name, user, driverId };
  }

  /**
   * Admin panel sign-in by email and password (AdminLogin). Only ADMIN accounts; an ADMIN_PHONES number is always let
   * in as an owner (also after an owner made it staff or a rider in the panel). 401 for a wrong email or password
   * (the same answer for both); 429 after [ADMIN_MAX_FAILURES] wrong tries for the email in 15 min.
   */
  async adminLogin(params: { email: string; password: string }): Promise<LoginResult> {
    const email = params.email.trim().toLowerCase();
    if (Number(await this.redis.get(`rl:${adminFailKey(email)}`)) >= ADMIN_MAX_FAILURES) {
      const waitS = Math.max(1, await this.redis.ttl(`rl:${adminFailKey(email)}`));
      throw new TooManyRequestsException(waitS, { message: 'Too many wrong passwords. Try again in 15 minutes.', code: 'ADMIN_LOGIN_PAUSED' });
    }
    const login = await this.prisma.adminLogin.findUnique({ where: { email }, include: { user: { include: { driver: true } } } });
    const isMatch = await verifyPassword(params.password, login?.passwordHash);
    const found = login?.user;
    const isServerOwner = !!found && this.env.adminPhones.includes(found.phone);
    if (!found || !isMatch || found.deletedAt || (found.role !== Role.ADMIN && !isServerOwner)) {
      await countHit(this.redis, adminFailKey(email), ADMIN_FAIL_WINDOW_S);
      throw new UnauthorizedException('Wrong email or password');
    }
    if (found.isBlocked) throw new ForbiddenException(found.blockedReason ?? 'Your account is blocked. Ask another admin to unblock it.');
    await this.redis.del(`rl:${adminFailKey(email)}`);
    const restoreOwner = isServerOwner && (found.role !== Role.ADMIN || found.adminLevel !== AdminLevel.OWNER);
    const user = await this.prisma.user.update({
      where: { id: found.id },
      data: { lastSignInAt: new Date(), ...(restoreOwner ? { role: Role.ADMIN, adminLevel: AdminLevel.OWNER } : {}) },
      include: { driver: true },
    });
    const accessToken = await this.issueToken({ sub: user.id, role: Role.ADMIN, driverId: user.driver?.id, app: 'admin' }, ADMIN_TOKEN_TTL);
    return { accessToken, isNewUser: false, user, driverId: user.driver?.id };
  }

  /**
   * Signs a JWT (also used after a role change, e.g. driver registration). The account's cached role is dropped first,
   * so the new token (and any older one) is checked against the account as it is now. It lasts JWT_EXPIRES_IN unless
   * [expiresIn] says otherwise.
   */
  async issueToken(payload: JwtPayload, expiresIn?: string): Promise<string> {
    await this.access.invalidate(payload.sub);
    return this.jwt.signAsync({ ...payload }, expiresIn ? { expiresIn: expiresIn as never } : undefined);
  }

  /**
   * Call after changing a user's role (or anything else about their account's access): their tokens act with the new
   * role from the next request, no new sign-in needed.
   */
  invalidateRole(userId: string): Promise<void> {
    return this.access.invalidate(userId);
  }
}
