import { Account } from "@/core/account/domain/account.entity";
import { Flow } from "../domain/flow.entity";
import { FlowRepository } from "../domain/flow.repository";
import { EntryFlowUseCase } from "./entry-flow.usecase";
import { InvalidFlowEntryException } from "../domain/exceptions/invalid-flow-entry.exception";
import { catchToResult } from "@/lib/shared/catch-to-result";

const mockAccountFrom: Account = {
  id: 1,
  slug: "assets:bank",
  desc: "my bank account",
  name: "Bank",
};

const mockAccountTo: Account = {
  id: 1,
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

const mockFlowRepository: FlowRepository = {
  entryFlow: jest.fn().mockResolvedValue(mockFlow),
  updateFlow: jest.fn(),
  findFlowById: jest.fn(),
};

beforeEach(() => {
  jest.clearAllMocks();
});

describe("EntryFlowUseCase", () => {
  const useCase = new EntryFlowUseCase(mockFlowRepository);
  describe("Invalid inputs", () => {
    it("should throw InvalidFlowInput error when ammout value is negative", async () => {
      const [result, error] = await catchToResult(
        async () =>
          await useCase.execute({
            accountFrom: mockAccountFrom,
            accountTo: mockAccountTo,
            amount: -2,
            occuredAt: new Date(),
          }),
      );
      expect(error).toBeInstanceOf(InvalidFlowEntryException);
      expect(mockFlowRepository.entryFlow).toHaveBeenCalledTimes(0);
      expect(result).toBeNull();
    });
  });
});
