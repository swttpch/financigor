import { FlowNotFoundException } from "../domain/exceptions/flow-not-found.exception";
import { Flow } from "../domain/flow.entity";
import { FlowRepository } from "../domain/flow.repository";

export class GetFlowByIdUseCase {
  constructor(private flowRepository: FlowRepository) {}

  async execute(id: number): Promise<Flow> {
    const result = await this.flowRepository.findFlowById(id);
    if (result === null) {
      throw new FlowNotFoundException(`Flow with id ${id} not found.`);
    }

    return result;
  }
}
