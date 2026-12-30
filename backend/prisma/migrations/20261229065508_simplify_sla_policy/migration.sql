/*
  Warnings:

  - You are about to drop the column `responseTime` on the `SLAPolicy` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[priority]` on the table `SLAPolicy` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "SLAPolicy" DROP COLUMN "responseTime";

-- CreateIndex
CREATE UNIQUE INDEX "SLAPolicy_priority_key" ON "SLAPolicy"("priority");
