import { Account } from "@/core/account/domain/account.entity";
import { Flow, ValidateFlowEntry } from "./flow.entity";
import { catchToResult } from "@/lib/shared/catch-to-result";
import { InvalidFlowEntryException } from "./exceptions/invalid-flow-entry.exception";

const mockAccountFrom: Account = {
  id: 1,
  slug: "assets:bank",
  desc: "my bank account",
  name: "Bank",
};

const mockAccountTo: Account = {
  id: 3,
  slug: "expenses:grocery",
  desc: "Grocery store",
  name: "Grocery store",
};

const mockFlow: Flow = {
  id: 1,
  accountFrom: mockAccountFrom,
  accountTo: mockAccountTo,
  amount: 25.6,
  occuredAt: new Date(),
};

describe("ValidateFlowEntry", () => {
  it("should be invalid when amount is negative", () => {
    const [data, error] = catchToResult(() =>
      ValidateFlowEntry.validate({
        amount: -5,
        accountFrom: {} as unknown as Account,
        accountTo: {} as unknown as Account,
        occuredAt: new Date(),
      }),
    );

    expect(data).toBeNull();
    expect(error).toBeInstanceOf(InvalidFlowEntryException);
    expect(error?.message).toBe("Flow amount value must be above 0");
  });

  it("should be invalid when account from and account to is the same", () => {
    const [data, error] = catchToResult(() =>
      ValidateFlowEntry.validate({
        amount: 2,
        accountFrom: { id: 1 } as unknown as Account,
        accountTo: { id: 1 } as unknown as Account,
        occuredAt: new Date(),
      }),
    );
    expect(data).toBeNull();
    expect(error).toBeInstanceOf(InvalidFlowEntryException);
    expect(error?.message).toBe("Can not flow to the same account");
  });

  it("should be invalid when occuredAt is in the future", () => {
    const [data, error] = catchToResult(() =>
      ValidateFlowEntry.validate({
        amount: 2,
        accountFrom: { id: 1 } as unknown as Account,
        accountTo: { id: 2 } as unknown as Account,
        occuredAt: new Date(new Date().getTime() + 2000),
      }),
    );
    expect(data).toBeNull();
    expect(error).toBeInstanceOf(InvalidFlowEntryException);
    expect(error?.message).toBe("Can not entry future flows");
  });

  it("should entry the flow successfully", () => {
    const [data, error] = catchToResult(() =>
      ValidateFlowEntry.validate({
        amount: mockFlow.amount,
        accountFrom: mockFlow.accountFrom,
        accountTo: mockFlow.accountTo,
        occuredAt: mockFlow.occuredAt,
      }),
    );

    expect(error).toBeNull();
    expect(data).toBe(true);
  });
});
