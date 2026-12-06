// Admin panel sign-in for the e2e suites: email and password (a phone code never gives an ADMIN token).

import type request from 'supertest';

import { hashPassword } from '../src/core/auth/password.js';
import type { PrismaService } from '../src/core/prisma/prisma.service.js';

/** The test owner: in ADMIN_PHONES (each suite sets it) with a known panel sign-in. */
export const ADMIN_PHONE = '9000000001';
export const ADMIN_EMAIL = 'owner@e2e.example.com';
export const ADMIN_PASSWORD = 'e2e owner password';

type Http = ReturnType<typeof request>;
type Auth = { Authorization: string };

/** Gives [userId] the panel sign-in [email] / [password], as Team › Staff or `npm run admin:login` does. */
export async function setAdminLogin(prisma: PrismaService, userId: string, email: string, password: string): Promise<void> {
  const login = { email, passwordHash: await hashPassword(password) };
  await prisma.adminLogin.upsert({ where: { userId }, create: { userId, ...login }, update: login });
}

/** POST /auth/admin/login; the token as request headers. */
export async function panelLogin(http: Http, email: string, password: string): Promise<Auth> {
  const res = await http.post('/v1/auth/admin/login').send({ email, password }).expect(200);
  return { Authorization: `Bearer ${res.body.accessToken as string}` };
}

/** The test owner's panel token: the account is made an owner with the known sign-in, then signs in. */
export async function ownerLogin(http: Http, prisma: PrismaService): Promise<Auth> {
  const phone = `+91${ADMIN_PHONE}`;
  const owner = { role: 'ADMIN', adminLevel: 'OWNER' } as const;
  const user = await prisma.user.upsert({ where: { phone }, create: { phone, ...owner }, update: owner, select: { id: true } });
  await setAdminLogin(prisma, user.id, ADMIN_EMAIL, ADMIN_PASSWORD);
  return panelLogin(http, ADMIN_EMAIL, ADMIN_PASSWORD);
}
