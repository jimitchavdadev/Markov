import type {
  ChannelRow,
  PageScreenRow,
  EcommerceItemRow,
  CohortRow,
  TechItem,
} from "./types";

export const SAMPLE_CHANNELS: ChannelRow[] = [
  {
    channel: "Organic Search",
    users: 48920,
    sessions: 72410,
    engagedSessions: 52850,
    engagementRate: 73.0,
    conversions: 1840,
    revenue: 92450.0,
    icon: "search",
  },
  {
    channel: "Direct",
    users: 32400,
    sessions: 46100,
    engagedSessions: 32730,
    engagementRate: 71.0,
    conversions: 1420,
    revenue: 71200.0,
    icon: "input",
  },
  {
    channel: "Paid Search",
    users: 28400,
    sessions: 41200,
    engagedSessions: 26360,
    engagementRate: 64.0,
    conversions: 1290,
    revenue: 84300.0,
    icon: "campaign",
  },
  {
    channel: "Email Marketing",
    users: 14200,
    sessions: 21800,
    engagedSessions: 16780,
    engagementRate: 77.0,
    conversions: 940,
    revenue: 62400.0,
    icon: "mail",
  },
  {
    channel: "Organic Social",
    users: 11800,
    sessions: 16400,
    engagedSessions: 9840,
    engagementRate: 60.0,
    conversions: 380,
    revenue: 18900.0,
    icon: "share",
  },
  {
    channel: "Referral",
    users: 8200,
    sessions: 11400,
    engagedSessions: 7750,
    engagementRate: 68.0,
    conversions: 290,
    revenue: 14800.0,
    icon: "link",
  },
];

export const SAMPLE_PAGES: PageScreenRow[] = [
  {
    path: "/",
    title: "Markov • Fast & Secure Edge Analytics",
    views: 89400,
    users: 54100,
    avgEngagementTime: "1m 48s",
    conversions: 840,
  },
  {
    path: "/pricing",
    title: "Transparent Cloud & Self-Hosted Pricing",
    views: 42100,
    users: 31200,
    avgEngagementTime: "2m 12s",
    conversions: 1240,
  },
  {
    path: "/docs/quickstart",
    title: "Quickstart Guide (<3KB SDK Integration)",
    views: 38200,
    users: 22400,
    avgEngagementTime: "4m 05s",
    conversions: 780,
  },
  {
    path: "/blog/migrating-from-ga4",
    title: "Zero-Bloat Guide: Migrating from GA4 & GTM",
    views: 29800,
    users: 21100,
    avgEngagementTime: "3m 34s",
    conversions: 520,
  },
];

export const SAMPLE_ECOMMERCE: EcommerceItemRow[] = [
  {
    itemId: "sku_enterprise_cloud",
    name: "Markov Enterprise Cloud (Annual)",
    category: "Subscriptions",
    views: 12400,
    cartAdds: 3100,
    purchases: 840,
    cartToViewRate: 25.0,
    revenue: 168000.0,
  },
  {
    itemId: "sku_team_pro",
    name: "Markov Team Pro Tier",
    category: "Subscriptions",
    views: 28900,
    cartAdds: 6400,
    purchases: 1980,
    cartToViewRate: 22.1,
    revenue: 99000.0,
  },
  {
    itemId: "sku_managed_cluster",
    name: "Dedicated Edge Worker Cluster Add-On",
    category: "Infrastructure",
    views: 8200,
    cartAdds: 1420,
    purchases: 420,
    cartToViewRate: 17.3,
    revenue: 63000.0,
  },
];

export const SAMPLE_COHORTS: CohortRow[] = [
  { cohortDate: "May 01 - May 07", users: 14200, day0: 100, day1: 34.2, day7: 21.4, day14: 17.8, day30: 14.2 },
  { cohortDate: "May 08 - May 14", users: 15800, day0: 100, day1: 36.1, day7: 23.0, day14: 18.5, day30: 15.1 },
  { cohortDate: "May 15 - May 21", users: 16400, day0: 100, day1: 37.5, day7: 24.2, day14: 19.4, day30: 16.0 },
  { cohortDate: "May 22 - May 28", users: 18200, day0: 100, day1: 38.9, day7: 25.4, day14: 20.1, day30: 16.8 },
];

export const SAMPLE_DEVICES: TechItem[] = [
  { name: "Desktop", percent: 54.2, users: 78500, icon: "desktop_windows" },
  { name: "Mobile", percent: 41.6, users: 60200, icon: "smartphone" },
  { name: "Tablet", percent: 4.2, users: 6100, icon: "tablet" },
];
