-- The Auto Priority vehicle is removed (13 Nov 2026). Its trips become Auto trips (their fares stay as charged), its
-- per-city fares are deleted, and it leaves every "Book any" list and surge zone; then the enum value goes.

-- AlterEnum
BEGIN;
UPDATE "Trip" SET "vehicleKind" = 'AUTO' WHERE "vehicleKind" = 'AUTO_PRIORITY';
UPDATE "Trip" SET "alsoKinds" = array_remove("alsoKinds", 'AUTO_PRIORITY') WHERE 'AUTO_PRIORITY' = ANY("alsoKinds");
UPDATE "Trip" SET "alsoFares" = "alsoFares" - 'AUTO_PRIORITY' WHERE jsonb_typeof("alsoFares") = 'object' AND "alsoFares" ? 'AUTO_PRIORITY';
UPDATE "MeterTrip" SET "vehicleKind" = 'AUTO' WHERE "vehicleKind" = 'AUTO_PRIORITY';
UPDATE "Driver" SET "vehicleKind" = 'AUTO' WHERE "vehicleKind" = 'AUTO_PRIORITY';
-- A surge for Auto Priority alone stays an auto surge (an empty list would mean every vehicle).
UPDATE "Zone" SET "vehicleKinds" = CASE
    WHEN 'AUTO' = ANY("vehicleKinds") THEN array_remove("vehicleKinds", 'AUTO_PRIORITY')
    ELSE array_replace("vehicleKinds", 'AUTO_PRIORITY', 'AUTO')
  END
  WHERE 'AUTO_PRIORITY' = ANY("vehicleKinds");
DELETE FROM "CityFareRule" WHERE "vehicleKind" = 'AUTO_PRIORITY';
CREATE TYPE "VehicleKind_new" AS ENUM ('BIKE', 'SCOOTY', 'AUTO', 'CAB', 'SEDAN', 'SUV', 'GOODS_BIKE', 'SCOOTY_PARCEL', 'AUTO_PARCEL', 'THREE_WHEELER', 'MINI_TRUCK', 'PICKUP', 'TRUCK');
ALTER TABLE "Trip" ALTER COLUMN "alsoKinds" DROP DEFAULT;
ALTER TABLE "Zone" ALTER COLUMN "vehicleKinds" DROP DEFAULT;
ALTER TABLE "Driver" ALTER COLUMN "vehicleKind" TYPE "VehicleKind_new" USING ("vehicleKind"::text::"VehicleKind_new");
ALTER TABLE "MeterTrip" ALTER COLUMN "vehicleKind" TYPE "VehicleKind_new" USING ("vehicleKind"::text::"VehicleKind_new");
ALTER TABLE "Trip" ALTER COLUMN "vehicleKind" TYPE "VehicleKind_new" USING ("vehicleKind"::text::"VehicleKind_new");
ALTER TABLE "Trip" ALTER COLUMN "alsoKinds" TYPE "VehicleKind_new"[] USING ("alsoKinds"::text::"VehicleKind_new"[]);
ALTER TABLE "Zone" ALTER COLUMN "vehicleKinds" TYPE "VehicleKind_new"[] USING ("vehicleKinds"::text::"VehicleKind_new"[]);
ALTER TABLE "CityFareRule" ALTER COLUMN "vehicleKind" TYPE "VehicleKind_new" USING ("vehicleKind"::text::"VehicleKind_new");
ALTER TYPE "VehicleKind" RENAME TO "VehicleKind_old";
ALTER TYPE "VehicleKind_new" RENAME TO "VehicleKind";
DROP TYPE "VehicleKind_old";
ALTER TABLE "Trip" ALTER COLUMN "alsoKinds" SET DEFAULT ARRAY[]::"VehicleKind"[];
ALTER TABLE "Zone" ALTER COLUMN "vehicleKinds" SET DEFAULT ARRAY[]::"VehicleKind"[];
COMMIT;
