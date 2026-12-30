-- AlterTable
ALTER TABLE "User" ADD COLUMN     "failedLoginAttempts" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "lockedUntil" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "PortalSettings" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "portalName" TEXT NOT NULL DEFAULT 'NCL ITSM Portal',
    "organizationName" TEXT NOT NULL DEFAULT 'Northern Coalfields Limited',
    "supportEmail" TEXT NOT NULL DEFAULT 'itsupport@ncl.co.in',
    "supportPhone" TEXT NOT NULL DEFAULT '0120-1234567',
    "emailNotifications" BOOLEAN NOT NULL DEFAULT true,
    "inAppNotifications" BOOLEAN NOT NULL DEFAULT true,
    "newTicketNotifications" BOOLEAN NOT NULL DEFAULT true,
    "ticketStatusNotifications" BOOLEAN NOT NULL DEFAULT true,
    "slaBreachNotifications" BOOLEAN NOT NULL DEFAULT true,
    "sessionTimeout" INTEGER NOT NULL DEFAULT 30,
    "maxLoginAttempts" INTEGER NOT NULL DEFAULT 5,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PortalSettings_pkey" PRIMARY KEY ("id")
);
