import { Account, ValidateAccountSlug } from "../domain/account.entity";
import { AccountRepository } from "../domain/account.repository";

export class GetAccountBySlugUseCase {
  constructor(private accountRepository: AccountRepository) {}

  async execute(slug: string): Promise<Account> {
    ValidateAccountSlug.validate(slug);

    return this.accountRepository.findBySlug(slug);
  }
}
