import { Flow, ValidateFlowEntry } from "../domain/flow.entity";
import { FlowRepository } from "../domain/flow.repository";
import { EntryFlowDTO } from "./dtos/entry-flow.dto";

export class EntryFlowUseCase {
  constructor(private flowRepository: FlowRepository) {}

  execute(entryFlow: EntryFlowDTO): Promise<Flow> {
    ValidateFlowEntry.validate(entryFlow);
    return this.flowRepository.entryFlow(entryFlow);
  }
}
