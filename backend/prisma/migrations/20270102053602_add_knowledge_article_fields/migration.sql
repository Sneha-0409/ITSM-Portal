/*
  Warnings:

  - A unique constraint covering the columns `[articleCode]` on the table `KnowledgeArticle` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `articleCode` to the `KnowledgeArticle` table without a default value. This is not possible if the table is not empty.
  - Added the required column `description` to the `KnowledgeArticle` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "KnowledgeArticle" ADD COLUMN     "articleCode" TEXT NOT NULL,
ADD COLUMN     "description" TEXT NOT NULL,
ADD COLUMN     "designation" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "KnowledgeArticle_articleCode_key" ON "KnowledgeArticle"("articleCode");

-- CreateIndex
CREATE INDEX "KnowledgeArticle_isPublished_idx" ON "KnowledgeArticle"("isPublished");
