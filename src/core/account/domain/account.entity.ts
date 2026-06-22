import { InvalidAccountSlugException } from "./exceptions/invalid-account-slug.exception";

export interface Account {
  id: number;
  name: string;
  slug: string;
  desc?: string;
}

export class ValidateAccountSlug {
  static validate(slug: string) {
    if (/\s/.test(slug)) {
      throw new InvalidAccountSlugException(slug);
    }

    return true;
  }
}

export class NormalizeAccountSlug {
  static execute(slug: string): string {
    slug = slug.toLocaleLowerCase();
    return slug;
  }
}
