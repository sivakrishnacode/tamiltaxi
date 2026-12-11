-- The dispatch log (admin "Who got this ride"): every driver a trip was offered to (or skipped), with the outcome,
-- and every search round (radius, drivers in range, eligible).
-- CreateEnum
CREATE TYPE "TripOfferOutcome" AS ENUM ('ACCEPTED', 'DECLINED', 'TIMED_OUT', 'RELEASED', 'CLOSED', 'SKIPPED_BUSY', 'SKIPPED_FULL');

-- CreateTable
CREATE TABLE "TripOffer" (
    "id" TEXT NOT NULL,
    "tripId" TEXT NOT NULL,
    "driverId" TEXT NOT NULL,
    "pickupKm" DOUBLE PRECISION,
    "pickupEtaMin" INTEGER,
    "offeredAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "outcome" "TripOfferOutcome",
    "answeredAt" TIMESTAMP(3),
    "byId" TEXT,

    CONSTRAINT "TripOffer_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TripSearch" (
    "id" TEXT NOT NULL,
    "tripId" TEXT NOT NULL,
    "at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "repeats" INTEGER NOT NULL DEFAULT 1,
    "radiusKm" DOUBLE PRECISION NOT NULL,
    "inRange" INTEGER NOT NULL,
    "eligible" INTEGER NOT NULL,

    CONSTRAINT "TripSearch_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "TripOffer_tripId_offeredAt_idx" ON "TripOffer"("tripId", "offeredAt");

-- CreateIndex
CREATE INDEX "TripOffer_driverId_offeredAt_idx" ON "TripOffer"("driverId", "offeredAt");

-- CreateIndex
CREATE INDEX "TripSearch_tripId_at_idx" ON "TripSearch"("tripId", "at");

-- AddForeignKey
ALTER TABLE "TripOffer" ADD CONSTRAINT "TripOffer_tripId_fkey" FOREIGN KEY ("tripId") REFERENCES "Trip"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TripOffer" ADD CONSTRAINT "TripOffer_driverId_fkey" FOREIGN KEY ("driverId") REFERENCES "Driver"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TripSearch" ADD CONSTRAINT "TripSearch_tripId_fkey" FOREIGN KEY ("tripId") REFERENCES "Trip"("id") ON DELETE CASCADE ON UPDATE CASCADE;

