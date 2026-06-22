import { PrismaClient, Prisma } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";
import { PayedMock } from "./payed";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});
const startDate = new Date(2025, 2, 1);
const accountData: Prisma.AccountCreateInput[] = [
  {
    slug: "despesas/mercado",
    desc: "O que eu gasto no mercado",
  },
  { slug: "ativos/dinheiro", desc: "Quanto tem no meu bolso" },
  {
    slug: "passivo/financiamento/carro/fordka",
    desc: "financiamento que fiz do carro Fordka",
    expense: {
      create: {
        name: "Financiamento do Fordka",
        extendedExpenseData: {
          financeira: "santander",
          financiado: 47127.44,
          qtd_parcelas: 48,
          vlr_parcela: 1769.8,
        },
        flows: {
          createMany: {
            data: new Array(48).fill(0).map((_, i) => {
              const currentDate = new Date(
                startDate.getFullYear(),
                startDate.getMonth() + i,
                1,
              );
              return {
                originalAmount: 1769.8,
                dueDate: currentDate,
                installmentNumber: i + 1,
              };
            }),
          },
        },
      },
    },
  },
];

const flowData: Prisma.FlowCreateInput[] = PayedMock.map((el) => ({
  accountFrom: {
    connect: {
      id: 20,
    },
  },
  accountTo: {
    connect: {
      id: 21,
    },
  },
  amount: el.value,
  occuredAt: new Date(el.when.year, el.when.month, el.when.day),
  expenseFlows: {
    connect: {
      expenseId_installmentNumber: {
        expenseId: 5,
        installmentNumber: el.n,
      },
    },
  },
}));

export async function main() {
  for (const u of accountData) {
    // console.log(u.expense?.create.flows.createMany.data);
    // await prisma.account.create({ data: u });
  }

  for (const u of flowData) {
    await prisma.flow.create({ data: u });
  }
}

main();
