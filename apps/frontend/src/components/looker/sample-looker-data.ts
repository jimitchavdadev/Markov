import type { ChannelRow, DrillRecord, AlertItem } from "./types";

export const SAMPLE_CHANNEL_DATA: ChannelRow[] = [
  { channel: "Paid Search (Google Ads)", revenue: 124200, conversionRate: 3.8, sessions: 41200, sharePct: 36.2 },
  { channel: "Direct Navigation", revenue: 89400, conversionRate: 4.1, sessions: 46100, sharePct: 26.0 },
  { channel: "Organic Search", revenue: 78400, conversionRate: 2.9, sessions: 72410, sharePct: 22.8 },
  { channel: "Paid Social (Meta CAPI)", revenue: 58200, conversionRate: 3.1, sessions: 28400, sharePct: 17.0 },
  { channel: "Email Marketing", revenue: 46500, conversionRate: 4.8, sessions: 21800, sharePct: 13.5 },
];

export const SAMPLE_DRILL_RECORDS: DrillRecord[] = [
  { id: "dr-01", timestamp: "17:42:19", channel: "Paid Search", event: "purchase", value: 249.99, ipHash: "blake3:9f8b...2a1c" },
  { id: "dr-02", timestamp: "17:40:02", channel: "Paid Search", event: "purchase", value: 189.50, ipHash: "blake3:7e1a...4d3f" },
  { id: "dr-03", timestamp: "17:38:14", channel: "Paid Search", event: "purchase", value: 499.00, ipHash: "blake3:3b2c...8a19" },
  { id: "dr-04", timestamp: "17:35:48", channel: "Paid Search", event: "purchase", value: 129.99, ipHash: "blake3:1c9d...5e2a" },
  { id: "dr-05", timestamp: "17:31:10", channel: "Paid Search", event: "purchase", value: 320.00, ipHash: "blake3:8f4a...9b7c" },
];

export const SAMPLE_ALERTS: AlertItem[] = [
  { id: "alt-1", title: "Checkout Drop-off Spike", metric: "checkout_abandonment", condition: ">", threshold: "45%", destination: "Slack #growth-alerts", status: "active" },
  { id: "alt-2", title: "API Ingestion Latency Warning", metric: "p95_latency_ms", condition: ">", threshold: "250ms", destination: "Email ops@markov.io", status: "active" },
  { id: "alt-3", title: "High-Value Enterprise Conversion", metric: "transaction_value", condition: ">", threshold: "$1,000", destination: "Webhook to HubSpot", status: "triggered" },
];

export const SAMPLE_LOOKML_CODE = `view: marketing_acquisition {
  sql_table_name: markov_olap.acquisition_events ;;

  dimension: acquisition_channel {
    type: string
    sql: \${TABLE}.channel ;;
    drill_fields: [campaign, source, transaction_id]
  }

  dimension: event_date {
    type: date
    sql: \${TABLE}.timestamp ;;
  }

  measure: total_revenue {
    type: sum
    sql: \${TABLE}.revenue_usd ;;
    value_format_name: usd
    drill_fields: [acquisition_channel, total_revenue]
  }

  measure: conversion_rate {
    type: number
    sql: 100.0 * \${total_purchases} / NULLIF(\${total_sessions}, 0) ;;
    value_format: "0.00%"
  }
}

explore: marketing_acquisition {
  label: "Executive Revenue & Attribution Explore"
  join: user_profiles {
    type: left_outer
    relationship: many_to_one
    sql_on: \${marketing_acquisition.user_hash} = \${user_profiles.user_hash} ;;
  }
}`;
