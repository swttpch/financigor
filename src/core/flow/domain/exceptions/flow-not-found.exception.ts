export class FlowNotFoundException extends Error {
  constructor(message = "Flow not found") {
    super(message);
    this.name = "InvalidFlowInput";
  }
}
