export class InvalidFlowEntryException extends Error {
  constructor(message = "Invalid flow input") {
    super(message);
    this.name = "InvalidFlowInput";
  }
}
