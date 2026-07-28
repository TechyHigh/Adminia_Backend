-- AlterTable
ALTER TABLE "AuditLog" ADD COLUMN     "requestMethod" TEXT,
ADD COLUMN     "requestPath" TEXT;
