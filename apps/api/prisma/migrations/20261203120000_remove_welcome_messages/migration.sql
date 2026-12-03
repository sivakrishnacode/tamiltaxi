-- WhatsApp welcome messages and WATX are removed (3 Dec 2026): login codes go by SMS, and nothing else used WhatsApp.
-- Drops the record of welcomes sent and their settings.

-- DropForeignKey
ALTER TABLE "WelcomeMessage" DROP CONSTRAINT "WelcomeMessage_userId_fkey";

-- DropTable
DROP TABLE "WelcomeMessage";

-- DropEnum
DROP TYPE "WelcomeTrigger";

-- Settings that only the welcomes used
DELETE FROM "AppSetting" WHERE "key" IN ('welcomeRiderEnabled', 'welcomeRiderTemplate', 'welcomeDriverRegisteredEnabled', 'welcomeDriverRegisteredTemplate', 'welcomeDriverApprovedEnabled', 'welcomeDriverApprovedTemplate');
