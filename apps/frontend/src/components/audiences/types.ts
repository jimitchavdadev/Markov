export interface AudienceItem {
  id: string;
  name: string;
  description: string;
  type: "standard" | "predictive" | "custom";
  usersCount: number;
  growthPct: number;
  membershipDurationDays: number;
  destinations: string[];
  status: "active" | "syncing" | "paused";
}

export interface PredictiveModelCard {
  id: string;
  title: string;
  description: string;
  modelType: "purchase_probability" | "churn_risk" | "revenue_prediction" | "first_time_buyer";
  readinessScore: number;
  eligibleUsers: number;
  topPercentileConversionRate: number;
  benchmarkRate: number;
}
