import {
  Account,
  NormalizeAccountSlug,
  ValidateAccountSlug,
} from "../domain/account.entity";
import { AccountRepository } from "../domain/account.repository";
import { CreateAccountDTO } from "./dtos/create-account.dto";

export class CreateAccountUseCase {
  constructor(private accountRepository: AccountRepository) {}

  async execute(account: CreateAccountDTO): Promise<Account> {
    ValidateAccountSlug.validate(account.slug);
    account.slug = NormalizeAccountSlug.execute(account.slug);
    return this.accountRepository.create(account);
  }
}
