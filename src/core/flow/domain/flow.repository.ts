import { Flow } from "./flow.entity";

export interface FlowRepository {
  entryFlow(flow: Omit<Flow, "id">): Promise<Flow>;
  updateFlow(id: number, flow: Partial<Flow>): Promise<Flow>;
  findFlowById(id: number): Promise<Flow | null>;
}
