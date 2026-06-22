import { Account } from "../../domain/account.entity";

export type CreateAccountDTO = Omit<Account, "id">;
