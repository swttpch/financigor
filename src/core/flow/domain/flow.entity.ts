import { Account } from "@/core/account/domain/account.entity";
import { InvalidFlowEntryException } from "./exceptions/invalid-flow-entry.exception";

export interface Flow {
  id: number;
  amount: number;
  accountFrom: Account;
  accountTo: Account;
  occuredAt: Date;
}

export class ValidateFlowEntry {
  static validate(flow: Omit<Flow, "id">) {
    if (flow.amount <= 0) {
      throw new InvalidFlowEntryException("Flow amount value must be above 0");
    }

    if (flow.accountFrom.id === flow.accountTo.id) {
      throw new InvalidFlowEntryException("Can not flow to the same account");
    }

    if (flow.occuredAt.getTime() > new Date().getTime()) {
      throw new InvalidFlowEntryException("Can not entry future flows");
    }

    return true;
  }
}
