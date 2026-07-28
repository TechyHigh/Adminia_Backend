/*
  Warnings:

  - A unique constraint covering the columns `[applicationId,type]` on the table `Document` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Document_applicationId_type_key" ON "Document"("applicationId", "type");
