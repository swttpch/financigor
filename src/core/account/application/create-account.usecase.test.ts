import { catchToResult } from "@/lib/shared/catch-to-result";
import { Account } from "../domain/account.entity";
import { AccountRepository } from "../domain/account.repository";
import { InvalidAccountSlugException } from "../domain/exceptions/invalid-account-slug.exception";
import { CreateAccountUseCase } from "./create-account.usecase";

const mockAccount: Account = {
  id: 1,
  slug: "assets:bank",
  desc: "my bank account",
  name: "Bank",
};

const mockAccountRepository: AccountRepository = {
  create: jest.fn().mockResolvedValue(mockAccount),
  findBySlug: jest.fn(),
};

beforeEach(() => {
  jest.clearAllMocks();
});

describe("CreateAccountUseCase", () => {
  const useCase = new CreateAccountUseCase(mockAccountRepository);
  it("should create a account with slug and description", async () => {
    const [result, e] = await catchToResult(
      async () =>
        await useCase.execute({
          slug: mockAccount.slug,
          desc: mockAccount.desc,
          name: mockAccount.name,
        }),
    );

    expect(mockAccountRepository.create).toHaveBeenCalledWith({
      slug: mockAccount.slug,
      desc: mockAccount.desc,
      name: mockAccount.name,
    });
    expect(mockAccountRepository.create).toHaveBeenCalledTimes(1);

    expect(result).toBe(mockAccount);
    expect(e).toBeNull();
  });

  it("should throw InvalidAccountSlugException if slug has space within it", async () => {
    const [result, e] = await catchToResult(
      async () =>
        await useCase.execute({
          slug: "liabilities:credit card",
          desc: "My credit card account",
          name: "Credit Card",
        }),
    );

    expect(result).toBeNull();
    expect(e).toBeInstanceOf(InvalidAccountSlugException);
    expect(mockAccountRepository.create).toHaveBeenCalledTimes(0);
  });
});
