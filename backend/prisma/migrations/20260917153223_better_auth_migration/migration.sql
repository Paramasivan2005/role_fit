/*
  Warnings:

  - You are about to drop the column `issuer` on the `account` table. All the data in the column will be lost.
  - You are about to drop the column `authProvider` on the `user` table. All the data in the column will be lost.
  - You are about to drop the column `avatarUrl` on the `user` table. All the data in the column will be lost.
  - You are about to drop the column `isEmailVerified` on the `user` table. All the data in the column will be lost.
  - You are about to drop the column `password` on the `user` table. All the data in the column will be lost.
  - You are about to drop the column `providerId` on the `user` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[providerId,accountId]` on the table `account` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "account_issuer_accountId_uidx";

-- DropIndex
DROP INDEX "user_authProvider_providerId_key";

-- AlterTable
ALTER TABLE "account" DROP COLUMN "issuer",
ALTER COLUMN "createdAt" DROP DEFAULT;

-- AlterTable
ALTER TABLE "session" ALTER COLUMN "createdAt" DROP DEFAULT;

-- AlterTable
ALTER TABLE "user" DROP COLUMN "authProvider",
DROP COLUMN "avatarUrl",
DROP COLUMN "isEmailVerified",
DROP COLUMN "password",
DROP COLUMN "providerId",
ALTER COLUMN "createdAt" DROP DEFAULT;

-- AlterTable
ALTER TABLE "verification" ALTER COLUMN "createdAt" DROP NOT NULL,
ALTER COLUMN "createdAt" DROP DEFAULT,
ALTER COLUMN "updatedAt" DROP NOT NULL;

-- DropEnum
DROP TYPE "AuthProvider";

-- CreateIndex
CREATE UNIQUE INDEX "account_providerId_accountId_key" ON "account"("providerId", "accountId");
