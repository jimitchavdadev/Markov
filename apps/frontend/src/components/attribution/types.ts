export interface ModelComparisonRow {
  channel: string;
  modelAConversions: number;
  modelBConversions: number;
  deltaConversions: number;
  modelARevenue: number;
  modelBRevenue: number;
  deltaRevenue: number;
}

export interface PathSequenceRow {
  path: string[];
  conversions: number;
  revenue: number;
  avgDaysToConvert: number;
  touchpointCount: number;
  earlyShare: number;
  midShare: number;
  lateShare: number;
}
