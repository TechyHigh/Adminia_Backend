/*
  Warnings:

  - The values [ID_PROOF,CLASS_10,CLASS_12] on the enum `DocumentType` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "DocumentType_new" AS ENUM ('PHOTO', 'SIGNATURE', 'DOB_PROOF', 'ANTI_RAGGING_DECLARATION', 'DOMICILE_DOCUMENT', 'FINAL_MARKSHEET');
ALTER TABLE "Document" ALTER COLUMN "type" TYPE "DocumentType_new" USING ("type"::text::"DocumentType_new");
ALTER TYPE "DocumentType" RENAME TO "DocumentType_old";
ALTER TYPE "DocumentType_new" RENAME TO "DocumentType";
DROP TYPE "public"."DocumentType_old";
COMMIT;
