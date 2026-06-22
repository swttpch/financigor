export class InvalidAccountSlugException extends Error {
  constructor(slug: string) {
    super(`Slug "${slug}" is invalid`);
    this.name = "InvalidAccountSlugException";
  }
}
