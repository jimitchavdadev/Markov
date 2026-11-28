import type {
  FunnelStepData,
  FreeFormRow,
  PathNode,
  SegmentOverlapItem,
} from "./types";

export const SAMPLE_FUNNEL_STEPS: FunnelStepData[] = [
  {
    step: 1,
    name: "Product Pageview",
    event: "view_item",
    users: 98400,
    dropoff: 0,
    completionRate: 100.0,
  },
  {
    step: 2,
    name: "Add to Cart",
    event: "add_to_cart",
    users: 34200,
    dropoff: 64200,
    completionRate: 34.8,
  },
  {
    step: 3,
    name: "Initiate Checkout",
    event: "begin_checkout",
    users: 18900,
    dropoff: 15300,
    completionRate: 55.3,
  },
  {
    step: 4,
    name: "Order Completed",
    event: "purchase",
    users: 11420,
    dropoff: 7480,
    completionRate: 60.4,
  },
];

export const SAMPLE_FREEFORM: FreeFormRow[] = [
  {
    dimension: "Direct / None",
    activeUsers: 34200,
    sessions: 48900,
    engagementRate: 72.4,
    conversions: 1420,
    revenue: 71200.0,
  },
  {
    dimension: "google / organic",
    activeUsers: 48920,
    sessions: 72410,
    engagementRate: 73.0,
    conversions: 1840,
    revenue: 92450.0,
  },
  {
    dimension: "google / cpc",
    activeUsers: 28400,
    sessions: 41200,
    engagementRate: 64.0,
    conversions: 1290,
    revenue: 84300.0,
  },
  {
    dimension: "newsletter / email",
    activeUsers: 14200,
    sessions: 21800,
    engagementRate: 77.0,
    conversions: 940,
    revenue: 62400.0,
  },
  {
    dimension: "linkedin / social",
    activeUsers: 11800,
    sessions: 16400,
    engagementRate: 60.0,
    conversions: 380,
    revenue: 18900.0,
  },
];

export const SAMPLE_PATH_TREE: PathNode[] = [
  {
    id: "home",
    label: "Landing (/) - 120,400 Users",
    users: 120400,
    percentage: 100,
    children: [
      {
        id: "pricing",
        label: "Pricing Page (/pricing) - 48,200",
        users: 48200,
        percentage: 40.0,
        children: [
          {
            id: "checkout",
            label: "Checkout Flow (/signup) - 18,400",
            users: 18400,
            percentage: 38.2,
          },
          {
            id: "contact",
            label: "Sales Contact (/enterprise) - 8,900",
            users: 8900,
            percentage: 18.5,
          },
        ],
      },
      {
        id: "docs",
        label: "Developer Docs (/docs) - 42,100",
        users: 42100,
        percentage: 35.0,
      },
      {
        id: "drop",
        label: "Direct Exit (Session End) - 30,100",
        users: 30100,
        percentage: 25.0,
      },
    ],
  },
];

export const SAMPLE_SEGMENT_OVERLAP: SegmentOverlapItem[] = [
  { name: "Segment A: Mobile Users", count: 60200, percentage: 41.6, color: "text-primary bg-primary/10 border-primary/20" },
  { name: "Segment B: Purchasers (Conversions)", count: 11420, percentage: 7.9, color: "text-secondary bg-secondary/10 border-secondary/20" },
  { name: "Segment C: High LTV ($200+)", count: 4820, percentage: 3.3, color: "text-tertiary bg-tertiary/10 border-tertiary/20" },
  { name: "Overlap A ∩ B: Mobile Purchasers", count: 4620, percentage: 3.2, color: "text-primary font-semibold" },
  { name: "Overlap A ∩ B ∩ C: High-LTV Mobile Buyers", count: 1840, percentage: 1.3, color: "text-secondary font-bold" },
];
