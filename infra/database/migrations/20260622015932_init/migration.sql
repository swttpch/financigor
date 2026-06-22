-- AlterTable
ALTER TABLE "Account" ALTER COLUMN "desc" DROP NOT NULL;

-- AlterTable
ALTER TABLE "ExpenseFlow" ADD COLUMN     "isPayed" BOOLEAN NOT NULL DEFAULT false;
