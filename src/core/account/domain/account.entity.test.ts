import { NormalizeAccountSlug, ValidateAccountSlug } from "./account.entity";
import { InvalidAccountSlugException } from "./exceptions/invalid-account-slug.exception";

describe("ValidateAccountSlug", () => {
  it("should be invalid slug when string contains space", () => {
    try {
      const slug = "liabilities:credit card";
      const result = ValidateAccountSlug.validate(slug);
      expect(result).toBe(false);
    } catch (e) {
      expect(e).toBeInstanceOf(InvalidAccountSlugException);
    }
  });

  it("should be a valid slug", () => {
    try {
      const slug = "liabilities:credit_card";
      const result = ValidateAccountSlug.validate(slug);
      expect(result).toBe(true);
    } catch (e) {
      expect(e).toBeInstanceOf(InvalidAccountSlugException);
    }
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
