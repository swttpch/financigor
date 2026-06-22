import { Account } from "../domain/account.entity";
import { AccountRepository } from "../domain/account.repository";
import { InvalidAccountSlugException } from "../domain/exceptions/invalid-account-slug.exception";
import { CreateAccountDTO } from "./dtos/create-account.dto";

export class CreateAccountUseCase {
  constructor(private accountRepository: AccountRepository) {}

  async execute(account: CreateAccountDTO): Promise<Account> {
    if (/\s/.test(account.slug)) {
      throw new InvalidAccountSlugException(account.slug);
    }
    return this.accountRepository.create(account);
  }
}
