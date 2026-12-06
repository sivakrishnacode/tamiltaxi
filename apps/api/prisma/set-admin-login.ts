// Sets an admin's panel email and password, making the account an ADMIN owner if it isn't one (made if the phone has
// no account). For the first owner on a new server, or an owner who forgot their password. The password is read from
// ADMIN_PASSWORD or, without it, from stdin, so it stays out of the command line and shell history:
//   printf '%s' 'the password' | npm run admin:login -w @tamiltaxi/api -- 9000000001 owner@example.com
// In the API container: printf '%s' '…' | docker compose exec -T api npx tsx prisma/set-admin-login.ts <phone> <email>
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';

import { hashPassword, PASSWORD_MAX, PASSWORD_MIN } from '../src/core/auth/password.js';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { AdminLevel, Role } from '../src/generated/prisma/enums.js';

async function readStdin(): Promise<string> {
  if (process.stdin.isTTY) return '';
  const chunks: Buffer[] = [];
  for await (const chunk of process.stdin) chunks.push(chunk as Buffer);
  return Buffer.concat(chunks).toString('utf8').replace(/\r?\n$/, '');
}

async function main(): Promise<void> {
  const [rawPhone, rawEmail] = process.argv.slice(2);
  const digits = rawPhone?.replace(/^\+91/, '') ?? '';
  const email = rawEmail?.trim().toLowerCase() ?? '';
  if (!/^[6-9]\d{9}$/.test(digits) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Usage: printf "%s" "<password>" | npm run admin:login -w @tamiltaxi/api -- <10-digit phone> <email>');
  }
  const password = process.env.ADMIN_PASSWORD ?? (await readStdin());
  if (password.length < PASSWORD_MIN || password.length > PASSWORD_MAX) throw new Error(`The password must be ${PASSWORD_MIN}–${PASSWORD_MAX} characters`);

  const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL ?? '' }) });
  try {
    const phone = `+91${digits}`;
    const login = { email, passwordHash: await hashPassword(password) };
    const owner = { role: Role.ADMIN, adminLevel: AdminLevel.OWNER, staffRoleId: null, adminCityIds: [] as string[] };
    const taken = await prisma.adminLogin.findUnique({ where: { email }, select: { user: { select: { phone: true } } } });
    if (taken && taken.user.phone !== phone) throw new Error(`Another admin (${taken.user.phone}) already signs in with ${email}`);
    // A sign-in drops the account's cached access first (AuthService.issueToken), so the new role applies at once.
    await prisma.user.upsert({
      where: { phone },
      create: { phone, ...owner, adminLogin: { create: login } },
      update: { ...owner, adminLogin: { upsert: { create: login, update: login } } },
    });
    console.log(`Admin sign-in set for ${phone} (${email}), an owner.`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((e: Error) => {
  console.error(e.message);
  process.exit(1);
});
