import { Account } from "../domain/account.entity";
import { AccountRepository } from "../domain/account.repository";
import { InvalidAccountSlugException } from "../domain/exceptions/invalid-account-slug.exception";
import { CreateAccountUseCase } from "./create-account.usecase";

const mockAccount: Account = {
  id: 1,
  slug: "assets:bank",
  desc: "bank of year",
};

const mockAccountRepository: AccountRepository = {
  create: jest.fn().mockResolvedValue(mockAccount),
};

describe("CreateAccountUseCase", () => {
  const useCase = new CreateAccountUseCase(mockAccountRepository);
  it("should create a account with slug and description", async () => {
    const result = await useCase.execute({
      slug: "assets:bank",
      desc: "bank of year",
    });

    expect(mockAccountRepository.create).toHaveBeenCalledWith({
      slug: "assets:bank",
      desc: "bank of year",
    });
    expect(mockAccountRepository.create).toHaveBeenCalledTimes(1);

    expect(result).toBe(mockAccount);

    jest.clearAllMocks();
  });
  it("should throw InvalidAccountSlugException if slug has space within it", async () => {
    try {
      const result = await useCase.execute({
        slug: "assets:bank 2",
        desc: "bank of year",
      });
    } catch (e) {
      expect(e).toBeInstanceOf(InvalidAccountSlugException);
      expect(mockAccountRepository.create).toHaveBeenCalledTimes(0);
    }
  });
});
