/*
  Warnings:

  - You are about to drop the column `amountPayed` on the `Flow` table. All the data in the column will be lost.
  - Added the required column `originalAmount` to the `ExpenseFlow` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "ExpenseFlow" ADD COLUMN     "originalAmount" DECIMAL(65,30) NOT NULL;

-- AlterTable
ALTER TABLE "Flow" DROP COLUMN "amountPayed";
