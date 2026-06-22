import { CreateAccountUseCase } from "../application/create-account.usecase";
import { PrismaAccountRepository } from "./prisma-account.repository";

const accountRepository = new PrismaAccountRepository();

export const createAccountUseCase = new CreateAccountUseCase(accountRepository);
