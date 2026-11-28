export interface TableCalcItem {
  name: string;
  expression: string;
}

export interface AiLookerResult {
  summary: string;
  explore: string;
  dimensions: string[];
  measures: string[];
  filters: Record<string, unknown>;
  table_calculations: TableCalcItem[];
  vis_type: "single_value" | "table" | "bar" | "column" | "line" | "pie" | "funnel";
  insights: string;
  raw_reasoning?: string;
  provider: string;
  model: string;
  duration_ms: number;
}

export interface LlmProvider {
  name: string;
  generateLookerReport(prompt: string, model?: string): Promise<AiLookerResult>;
}
