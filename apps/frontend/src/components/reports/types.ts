export interface ChannelRow {
  channel: string;
  users: number;
  sessions: number;
  engagedSessions: number;
  engagementRate: number;
  conversions: number;
  revenue: number;
  icon: string;
}

export interface PageScreenRow {
  path: string;
  title: string;
  views: number;
  users: number;
  avgEngagementTime: string;
  conversions: number;
}

export interface EcommerceItemRow {
  itemId: string;
  name: string;
  category: string;
  views: number;
  cartAdds: number;
  purchases: number;
  cartToViewRate: number;
  revenue: number;
}

export interface CohortRow {
  cohortDate: string;
  users: number;
  day0: number;
  day1: number;
  day7: number;
  day14: number;
  day30: number;
}

export interface TechItem {
  name: string;
  percent: number;
  users: number;
  icon: string;
}
