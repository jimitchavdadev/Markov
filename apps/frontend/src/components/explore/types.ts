export interface FunnelStepData {
  step: number;
  name: string;
  event: string;
  users: number;
  dropoff: number;
  completionRate: number;
}

export interface FreeFormRow {
  dimension: string;
  activeUsers: number;
  sessions: number;
  engagementRate: number;
  conversions: number;
  revenue: number;
}

export interface PathNode {
  id: string;
  label: string;
  users: number;
  percentage: number;
  children?: PathNode[];
}

export interface SegmentOverlapItem {
  name: string;
  count: number;
  percentage: number;
  color: string;
}
