-- AlterTable
ALTER TABLE "AuditLog" ADD COLUMN     "description" TEXT,
ADD COLUMN     "success" BOOLEAN NOT NULL DEFAULT true;
