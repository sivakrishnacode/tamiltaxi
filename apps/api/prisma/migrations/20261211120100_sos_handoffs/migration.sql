-- An SOS keeps who admins handed it to (112, the police station, a family contact).
-- CreateEnum
CREATE TYPE "SosHandoffTo" AS ENUM ('EMERGENCY_112', 'POLICE_STATION', 'FAMILY', 'OTHER');

-- CreateTable
CREATE TABLE "SosHandoff" (
    "id" TEXT NOT NULL,
    "sosId" TEXT NOT NULL,
    "to" "SosHandoffTo" NOT NULL,
    "note" TEXT,
    "byId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SosHandoff_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "SosHandoff_sosId_createdAt_idx" ON "SosHandoff"("sosId", "createdAt");

-- AddForeignKey
ALTER TABLE "SosHandoff" ADD CONSTRAINT "SosHandoff_sosId_fkey" FOREIGN KEY ("sosId") REFERENCES "Sos"("id") ON DELETE CASCADE ON UPDATE CASCADE;

