import { Flow, ValidateFlowEntry } from "../domain/flow.entity";
import { FlowRepository } from "../domain/flow.repository";
import { UpdateFlowDTO } from "./dtos/update-flow.dto";
import { GetFlowByIdUseCase } from "./get-flow-by-id.usecase";

export class UpdateFlowUseCase {
  constructor(
    private getFlowByIdUseCase: GetFlowByIdUseCase,
    private flowRepository: FlowRepository,
  ) {}

  async execute(id: number, partialFlow: UpdateFlowDTO): Promise<Flow> {
    let flow = await this.getFlowByIdUseCase.execute(id);

    flow = { ...flow, ...partialFlow };

    ValidateFlowEntry.validate(flow);

    return this.flowRepository.entryFlow(flow);
  }
}
