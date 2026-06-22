/*
  Warnings:

  - The primary key for the `ExpenseFlow` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - Added the required column `installmentNumber` to the `ExpenseFlow` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "ExpenseFlow" DROP CONSTRAINT "ExpenseFlow_pkey",
ADD COLUMN     "installmentNumber" INTEGER NOT NULL,
ADD CONSTRAINT "ExpenseFlow_pkey" PRIMARY KEY ("expenseId", "installmentNumber");
