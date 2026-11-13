-- Tamil Taxi is free for drivers: the paid plan system is removed (13 Nov 2026).
-- Drops every plan, subscription (the free-trial rows) and plan payment, and the plan settings.

-- DropForeignKey
ALTER TABLE "Payment" DROP CONSTRAINT "Payment_subscriptionId_fkey";

-- DropForeignKey
ALTER TABLE "Subscription" DROP CONSTRAINT "Subscription_driverId_fkey";

-- DropForeignKey
ALTER TABLE "Subscription" DROP CONSTRAINT "Subscription_planId_fkey";

-- DropTable
DROP TABLE "Payment";

-- DropTable
DROP TABLE "Subscription";

-- DropTable
DROP TABLE "Plan";

-- DropEnum
DROP TYPE "PaymentStatus";

-- DropEnum
DROP TYPE "PlanPeriod";

-- DropEnum
DROP TYPE "SubscriptionStatus";

-- Settings that only plans used
DELETE FROM "AppSetting" WHERE "key" IN ('driverPlansEnabled', 'trialDays', 'graceDays');
