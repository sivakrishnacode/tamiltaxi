/**
 * Load-test accounts: approved drivers and riders, with ready-made sign-in tokens. Only for a throwaway copy of the
 * stack (never staging or production: it writes thousands of rows and prints tokens).
 *
 * Copy into the API container's prisma folder and run there (it needs the generated Prisma client and JWT_SECRET):
 *   docker cp seed.ts tamiltaxi-api-1:/repo/apps/api/prisma/seed-load-test.ts
 *   docker exec -w /repo/apps/api tamiltaxi-api-1 npx tsx prisma/seed-load-test.ts --drivers 6000 --riders 15000 --out /tmp/lt-users.json
 *   docker exec -w /repo/apps/api tamiltaxi-api-1 npx tsx prisma/seed-load-test.ts --clear
 *
 * Drivers are `lt_drv_<n>` (bike, auto, cab), riders `lt_rider_<n>`; every rider's ride OTP is 1234.
 */
import 'dotenv/config';
import { writeFileSync } from 'node:fs';

import { PrismaPg } from '@prisma/adapter-pg';
import jwt from 'jsonwebtoken';

import { PrismaClient } from '../src/generated/prisma/client.js';
import type { KycDocType, VehicleKind } from '../src/generated/prisma/enums.js';

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL ?? '' }) });

const KINDS: readonly { kind: VehicleKind; share: number; model: string }[] = [
  { kind: 'BIKE', share: 0.4, model: 'Honda Shine' },
  { kind: 'AUTO', share: 0.3, model: 'Bajaj RE' },
  { kind: 'CAB', share: 0.3, model: 'Maruti Dzire' },
];
const DOCS: KycDocType[] = ['DRIVING_LICENCE', 'AADHAAR', 'VEHICLE_RC', 'INSURANCE', 'POLICE_VERIFICATION'];
const CHUNK = 1000;
export const RIDE_OTP = '1234';

const arg = (flag: string): string | undefined => {
  const i = process.argv.indexOf(flag);
  return i >= 0 ? process.argv[i + 1] : undefined;
};
const pad = (n: number): string => String(n).padStart(6, '0');
const kindOf = (i: number, n: number): (typeof KINDS)[number] => {
  let edge = 0;
  for (const k of KINDS) {
    edge += k.share * n;
    if (i < edge) return k;
  }
  return KINDS[KINDS.length - 1];
};

async function inChunks<T>(rows: T[], write: (chunk: T[]) => Promise<unknown>): Promise<void> {
  for (let i = 0; i < rows.length; i += CHUNK) await write(rows.slice(i, i + CHUNK));
}

async function clear(): Promise<void> {
  const ids = { startsWith: 'lt_' };
  await prisma.trip.deleteMany({ where: { passengerId: ids } });
  const { count } = await prisma.user.deleteMany({ where: { id: ids } });
  console.log(`Removed ${count} load-test accounts and their trips`);
}

async function main(): Promise<void> {
  if (process.argv.includes('--clear')) return clear();
  const secret = process.env.JWT_SECRET ?? '';
  if (!secret) throw new Error('JWT_SECRET is not set');
  const nDrivers = Number(arg('--drivers') ?? 1000);
  const nRiders = Number(arg('--riders') ?? 3000);
  const out = arg('--out') ?? '/tmp/lt-users.json';
  await clear();

  const drivers = Array.from({ length: nDrivers }, (_, i) => ({ id: `lt_drv_${pad(i)}`, phone: `+918${pad(i)}000`, ...kindOf(i, nDrivers) }));
  const riders = Array.from({ length: nRiders }, (_, i) => ({ id: `lt_rider_${pad(i)}`, phone: `+917${pad(i)}000` }));

  await inChunks(drivers, (c) =>
    prisma.user.createMany({ data: c.map((d) => ({ id: d.id, phone: d.phone, name: `Load Driver ${d.id.slice(7)}`, role: 'DRIVER' as const, identityStatus: 'APPROVED' as const })) }),
  );
  await inChunks(drivers, (c) =>
    prisma.driver.createMany({
      data: c.map((d) => ({
        id: d.id, userId: d.id, workType: 'RIDES' as const, vehicleKind: d.kind, vehicleModel: d.model, vehicleColor: 'White',
        plate: `LT ${d.id.slice(7)}`, upiId: `${d.id}@okaxis`, status: 'APPROVED' as const, photoFile: 'load-test.png', photoUpdatedAt: new Date(),
      })),
    }),
  );
  await inChunks(drivers, (c) => prisma.kycDocument.createMany({ data: c.flatMap((d) => DOCS.map((type) => ({ driverId: d.id, type, status: 'VERIFIED' as const }))) }));
  await inChunks(riders, (c) => prisma.user.createMany({ data: c.map((r) => ({ id: r.id, phone: r.phone, name: `Load Rider ${r.id.slice(9)}`, role: 'PASSENGER' as const, rideOtp: RIDE_OTP })) }));

  const sign = (payload: object): string => jwt.sign(payload, secret, { expiresIn: '3d' });
  const users = {
    drivers: drivers.map((d) => ({ id: d.id, kind: d.kind, token: sign({ sub: d.id, role: 'DRIVER', driverId: d.id, app: 'driver' }) })),
    riders: riders.map((r) => ({ id: r.id, token: sign({ sub: r.id, role: 'PASSENGER', app: 'passenger' }) })),
  };
  writeFileSync(out, JSON.stringify(users));
  console.log(`Seeded ${nDrivers} drivers and ${nRiders} riders; tokens in ${out}`);
}

main()
  .catch((e: unknown) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => void prisma.$disconnect());
