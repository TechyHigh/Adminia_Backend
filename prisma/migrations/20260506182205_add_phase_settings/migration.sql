-- AlterTable
ALTER TABLE "Application" ADD COLUMN     "formData" JSONB,
ADD COLUMN     "submittedAt" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "PhaseSetting" (
    "id" TEXT NOT NULL,
    "collegeId" TEXT NOT NULL,
    "phase1Enabled" BOOLEAN NOT NULL DEFAULT false,
    "phase2Enabled" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PhaseSetting_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "PhaseSetting_collegeId_key" ON "PhaseSetting"("collegeId");

-- CreateIndex
CREATE INDEX "Application_phase_idx" ON "Application"("phase");

-- AddForeignKey
ALTER TABLE "PhaseSetting" ADD CONSTRAINT "PhaseSetting_collegeId_fkey" FOREIGN KEY ("collegeId") REFERENCES "College"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
