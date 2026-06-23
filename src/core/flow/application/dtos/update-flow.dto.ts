import { Flow } from "../../domain/flow.entity";

export type UpdateFlowDTO = Partial<Omit<Flow, "id">>;
