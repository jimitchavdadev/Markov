import type { DebugDevice, DebugEvent } from "./types";

export const SAMPLE_DEBUG_DEVICES: DebugDevice[] = [
  {
    id: "dev-01",
    name: "MacBook Pro M3 (Chrome 131)",
    ipHash: "blake3:9f8b...2a1c",
    os: "macOS 15.1",
    browser: "Chrome",
    active: true,
  },
  {
    id: "dev-02",
    name: "iPhone 16 Pro (Mobile Safari)",
    ipHash: "blake3:4c7d...8e9b",
    os: "iOS 18.2",
    browser: "Safari",
    active: false,
  },
];

export const SAMPLE_DEBUG_EVENTS: DebugEvent[] = [
  {
    id: "evt-01",
    name: "purchase",
    timestamp: "17:42:19",
    relativeSeconds: 4,
    isConversion: true,
    validationStatus: "valid",
    parameters: {
      transaction_id: "tx_9812480",
      value: 249.99,
      currency: "USD",
      items_count: 2,
      payment_type: "credit_card",
      coupon: "SUMMER25",
    },
    userProperties: {
      customer_tier: "enterprise",
      lifetime_purchases: 4,
      account_age_days: 128,
    },
  },
  {
    id: "evt-02",
    name: "add_to_cart",
    timestamp: "17:42:01",
    relativeSeconds: 22,
    isConversion: false,
    validationStatus: "valid",
    parameters: {
      item_id: "prod_core_01",
      item_name: "Markov Edge Pro License",
      price: 249.99,
      quantity: 1,
    },
    userProperties: {
      customer_tier: "enterprise",
      lifetime_purchases: 3,
    },
  },
  {
    id: "evt-03",
    name: "scroll",
    timestamp: "17:41:45",
    relativeSeconds: 38,
    isConversion: false,
    validationStatus: "valid",
    parameters: {
      percent_scrolled: 90,
      page_location: "https://markov.dev/pricing",
    },
    userProperties: {
      customer_tier: "enterprise",
    },
  },
  {
    id: "evt-04",
    name: "page_view",
    timestamp: "17:41:22",
    relativeSeconds: 59,
    isConversion: false,
    validationStatus: "valid",
    parameters: {
      page_title: "Markov Analytics & Tag Engine",
      page_location: "https://markov.dev/",
      page_referrer: "https://google.com/",
    },
    userProperties: {
      customer_tier: "enterprise",
    },
  },
];
