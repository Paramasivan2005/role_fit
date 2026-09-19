/*
  Warnings:

  - A unique constraint covering the columns `[resetToken]` on the table `PasswordReset` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "PasswordReset_email_idx";

-- AlterTable
ALTER TABLE "PasswordReset" ADD COLUMN     "resetToken" TEXT,
ADD COLUMN     "verified" BOOLEAN NOT NULL DEFAULT false;

-- CreateIndex
CREATE UNIQUE INDEX "PasswordReset_resetToken_key" ON "PasswordReset"("resetToken");
