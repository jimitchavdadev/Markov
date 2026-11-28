export interface ContractDefinition {
  id: string;
  name: string;
  version: string;
  title: string;
  constName: string;
  typeName: string;
  fieldsSummary: string;
  adherenceRate: string;
  isWarning?: boolean;
  statusText: string;
  description: string;
  code: string;
}

export interface PipelineSimulationResult {
  status: "ready" | "success" | "blocked" | "error";
  statusText: string;
  dntBlocked: boolean;
  redactedKeys: string[];
  originalBytes: number;
  cleanBytes: number;
  compressedBytes: number;
  cleanPayload: Record<string, unknown>;
  errorMessage?: string;
  durationMs: number;
}
