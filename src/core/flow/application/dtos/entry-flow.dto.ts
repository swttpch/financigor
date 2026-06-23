import { Flow } from "../../domain/flow.entity";

export type EntryFlowDTO = Omit<Flow, "id">;
