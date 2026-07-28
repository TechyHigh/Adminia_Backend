/*
  Warnings:

  - You are about to drop the column `phone` on the `College` table. All the data in the column will be lost.
  - Added the required column `email` to the `College` table without a default value. This is not possible if the table is not empty.
  - Added the required column `mobile` to the `College` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "College" DROP COLUMN "phone",
ADD COLUMN     "email" TEXT NOT NULL,
ADD COLUMN     "mobile" TEXT NOT NULL;
