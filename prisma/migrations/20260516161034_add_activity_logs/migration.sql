-- AlterTable
ALTER TABLE "ActivityLog" ADD COLUMN     "description" TEXT,
ALTER COLUMN "entityId" DROP NOT NULL;
