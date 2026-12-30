-- AlterTable
ALTER TABLE "Ticket" ADD COLUMN     "slaBreached" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "slaBreachedAt" TIMESTAMP(3);
