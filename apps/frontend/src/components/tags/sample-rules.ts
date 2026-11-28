import type {
  TriggerRuleItem,
  DestinationConnectorItem,
} from "./types";

export { SAMPLE_SCENARIOS } from "./sample-scenarios";

export const SAMPLE_TRIGGER_RULES: TriggerRuleItem[] = [
  {
    id: "trig_edge_ord_901a",
    name: "High-Value Conversion Purchase",
    status: "Live",
    firedCountText: "1,420 fired today • 100% OK",
    hashMode: "Salted SHA-256",
    icon: "shopping_cart_checkout",
    conditions: [
      { field: "Event Name", operator: "EQUALS", value: '"OrderCompleted"', isFirst: true },
      { field: "payload.order_value", operator: ">=", value: "150.00 USD" },
      { field: "consent.ad_storage", operator: "EQUALS", value: '"granted"' },
    ],
    targets: [
      {
        name: "Meta Conversions API (CAPI)",
        subtext: "SHA256 Client-Hashed PII",
        icon: "public",
        color: "text-[#1877F2]",
      },
      {
        name: "Google Ads Enhanced",
        subtext: "Server-Side Normalizer v2",
        icon: "ads_click",
        color: "text-[#4285F4]",
      },
    ],
  },
  {
    id: "trig_edge_lead_04b",
    name: "Enterprise Lead Signup",
    status: "Live",
    firedCountText: "34 fired today • 100% OK",
    hashMode: "Routing Latency: 0.8ms",
    icon: "corporate_fare",
    conditions: [
      { field: "request.path", operator: "STARTS WITH", value: '"/signup"', isFirst: true },
      { field: "payload.company_size", operator: "IN", value: "['50-250', '250+']" },
    ],
    targets: [
      {
        name: "Slack #enterprise-alerts",
        subtext: "Rich BlockKit Payload",
        icon: "chat",
        color: "text-secondary",
      },
      {
        name: "Customer.io Track API",
        subtext: "Campaign Pipeline Hook",
        icon: "outgoing_mail",
        color: "text-primary",
      },
    ],
  },
];

export const SAMPLE_CONNECTORS: DestinationConnectorItem[] = [
  {
    id: "meta_capi",
    name: "Meta CAPI Direct",
    iconText: "M",
    iconName: "share",
    reqPerSec: "1,820 req/s",
    latencyText: "p99: 4.2ms",
    statusText: "Live (0 Drops)",
    substatus: "Key rotated 1d ago",
    colorClass: "text-primary",
  },
  {
    id: "google_ads",
    name: "Google Ads Enhanced",
    iconText: "G",
    iconName: "ads_click",
    reqPerSec: "940 req/s",
    latencyText: "Rate Guard: 5k/s",
    statusText: "Active",
    substatus: "OAuth Refresh Valid",
    colorClass: "text-tertiary",
  },
  {
    id: "bigquery",
    name: "BigQuery Storage Write",
    iconText: "BQ",
    iconName: "database",
    reqPerSec: "24.8k msg/s",
    latencyText: "Zero PII",
    statusText: "Batch: 250ms",
    substatus: "Schema Synced",
    colorClass: "text-secondary",
  },
  {
    id: "slack",
    name: "Slack Webhook Router",
    iconText: "#",
    iconName: "chat_bubble",
    reqPerSec: "12 alerts/min",
    latencyText: "Throttled",
    statusText: "Operational",
    substatus: "TLS 1.3 Strict",
    colorClass: "text-primary",
  },
  {
    id: "snowflake",
    name: "Snowflake Streaming",
    iconText: "SF",
    iconName: "cloud_sync",
    reqPerSec: "Direct Pipe Egress",
    latencyText: "Parquet",
    statusText: "Synced",
    substatus: "Auto-Partitioned",
    colorClass: "text-tertiary",
  },
];
