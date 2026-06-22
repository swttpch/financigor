import { Account } from "./account.entity";

export interface AccountRepository {
  create(account: Omit<Account, "id">): Promise<Account>;
  // findById(id: number): Promise<Account>;
  // findBySlug(slug: string): Promise<Account>;
  // update(account: Partial<Account>): Promise<Account>;
}
