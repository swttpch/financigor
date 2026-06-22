-- DropForeignKey
ALTER TABLE "ExpenseFlow" DROP CONSTRAINT "ExpenseFlow_flowId_fkey";

-- AlterTable
ALTER TABLE "ExpenseFlow" ALTER COLUMN "flowId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "ExpenseFlow" ADD CONSTRAINT "ExpenseFlow_flowId_fkey" FOREIGN KEY ("flowId") REFERENCES "Flow"("id") ON DELETE SET NULL ON UPDATE CASCADE;
