export interface LookerTileData {
  id: string;
  title: string;
  visType: "single_value" | "bar" | "line" | "table" | "funnel";
  explore: string;
  value?: string;
  change?: string;
  isPositive?: boolean;
  benchmark?: string;
}

export interface ChannelRow {
  channel: string;
  revenue: number;
  conversionRate: number;
  sessions: number;
  sharePct: number;
}

export interface DrillRecord {
  id: string;
  timestamp: string;
  channel: string;
  event: string;
  value: number;
  ipHash: string;
}

export interface AlertItem {
  id: string;
  title: string;
  metric: string;
  condition: string;
  threshold: string;
  destination: string;
  status: "active" | "triggered" | "paused";
}
