-- CreateTable
CREATE TABLE "FavoriteTemplate" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "templateId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "FavoriteTemplate_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "FavoriteTemplate_templateId_idx" ON "FavoriteTemplate"("templateId");

-- CreateIndex
CREATE UNIQUE INDEX "FavoriteTemplate_userId_templateId_key" ON "FavoriteTemplate"("userId", "templateId");

-- AddForeignKey
ALTER TABLE "FavoriteTemplate" ADD CONSTRAINT "FavoriteTemplate_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FavoriteTemplate" ADD CONSTRAINT "FavoriteTemplate_templateId_fkey" FOREIGN KEY ("templateId") REFERENCES "ResumeTemplate"("id") ON DELETE CASCADE ON UPDATE CASCADE;
