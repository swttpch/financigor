import { Account } from "../domain/account.entity";
import { AccountRepository } from "../domain/account.repository";
import { InvalidAccountSlugException } from "../domain/exceptions/invalid-account-slug.exception";
import { GetAccountBySlugUseCase } from "./get-account-by-slug.usecase";

const mockAccount: Account = {
  id: 1,
  slug: "liabilities:credit_card",
  desc: "My credit card",
  name: "Credit Card",
};

const mockAccountRepository: AccountRepository = {
  create: jest.fn(),
  findBySlug: jest.fn().mockResolvedValue(mockAccount),
};

beforeEach(() => {
  jest.clearAllMocks();
});

describe("GetAccountBySlugUseCase", () => {
  const useCase = new GetAccountBySlugUseCase(mockAccountRepository);
  it("should return an account", async () => {
    const result = await useCase.execute("liabilities:credit_card");
    expect(mockAccountRepository.findBySlug).toHaveBeenCalledWith(
      "liabilities:credit_card",
    );
    expect(mockAccountRepository.findBySlug).toHaveBeenCalledTimes(1);

    expect(result).toBe(mockAccount);
  });
  it("should throw InvalidAccountSlugException cause of invalid slug", async () => {
    try {
      const result = await useCase.execute("liabilities:credit card");
    } catch (e) {
      expect(e).toBeInstanceOf(InvalidAccountSlugException);
      expect(mockAccountRepository.findBySlug).toHaveBeenCalledTimes(0);
    }
  });
});
