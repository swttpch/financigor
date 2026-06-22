import prisma from "@/lib/prisma";
import { CreateAccountDTO } from "../application/dtos/create-account.dto";
import { Account } from "../domain/account.entity";
import { AccountRepository } from "../domain/account.repository";

export class PrismaAccountRepository implements AccountRepository {
  async create(account: CreateAccountDTO): Promise<Account> {
    const newAccount = await prisma.account.create({
      data: {
        slug: account.slug,
        desc: account.desc,
        name: account.name,
      },
    });

    return {
      id: newAccount.id,
      slug: newAccount.slug,
      name: newAccount.name,
      desc: newAccount.desc || undefined,
    };
  }
  findById(id: number): Promise<Account> {
    throw new Error("Method not implemented.");
  }
  findBySlug(slug: string): Promise<Account> {
    throw new Error("Method not implemented.");
  }
  update(account: Partial<Account>): Promise<Account> {
    throw new Error("Method not implemented.");
  }
}
