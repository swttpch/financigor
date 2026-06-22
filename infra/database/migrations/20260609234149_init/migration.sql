/*
  Warnings:

  - Added the required column `dueDate` to the `ExpenseFlow` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "ExpenseFlow" ADD COLUMN     "dueDate" TIMESTAMP(3) NOT NULL;
