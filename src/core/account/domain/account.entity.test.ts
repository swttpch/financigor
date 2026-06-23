import { catchToResult } from "@/lib/shared/catch-to-result";
import { NormalizeAccountSlug, ValidateAccountSlug } from "./account.entity";
import { InvalidAccountSlugException } from "./exceptions/invalid-account-slug.exception";

describe("ValidateAccountSlug", () => {
  it("should be invalid slug when string contains space", () => {
    const slug = "liabilities:credit card";
    const [result, error] = catchToResult(() =>
      ValidateAccountSlug.validate(slug),
    );
    expect(error).toBeInstanceOf(InvalidAccountSlugException);
    expect(result).toBeNull();
  });

  it("should be a valid slug", () => {
    const slug = "liabilities:credit_card";
    const [result, error] = catchToResult(() =>
      ValidateAccountSlug.validate(slug),
    );
    expect(result).toBe(true);
    expect(error).toBeNull();
  });
});

describe("NormalizeAccountSlug", () => {
  it("should normalize slug to a lowercase string", () => {
    const slug = "ASSETS:BANK";
    const normalizedSlug = NormalizeAccountSlug.execute(slug);
    expect(normalizedSlug).toBe("assets:bank");
  });

  it("should do nothing to slug", () => {
    const slug = "assets:cash";
    const normalizedSlug = NormalizeAccountSlug.execute(slug);
    expect(normalizedSlug).toBe("assets:cash");
  });
});
