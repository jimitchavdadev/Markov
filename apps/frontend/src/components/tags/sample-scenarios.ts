import type { SimulationScenario } from "./types";

export const SAMPLE_SCENARIOS: Record<string, SimulationScenario> = {
  order: {
    id: "order",
    label: "OrderCompleted ($240)",
    input: {
      event: "OrderCompleted",
      order_value: 240.0,
      currency: "USD",
      email: "c.finch@enterprise-cloud.net",
      consent: {
        ad_storage: "granted",
        analytics_storage: "granted",
      },
    },
    output: {
      event_name: "Purchase",
      event_time: 1718910412,
      action_source: "server",
      user_data: {
        em: "9b71d224bd62f3785d96d46ad3ea3d73319bfbc2890caadae2dff72519673ca7",
        client_ip_address: null,
      },
      custom_data: {
        value: 240.0,
        currency: "USD",
      },
      dispatched_targets: [
        "Meta Conversions API",
        "Google Ads Enhanced Conversions",
      ],
    },
    matchedText: "Matched: High-Value Purchase (2 Tags)",
  },
  lead: {
    id: "lead",
    label: "Enterprise Lead (50+)",
    input: {
      event: "LeadSignup",
      path: "/signup/enterprise",
      company_size: "250+",
      email: "director@quantum-labs.io",
      consent: {
        ad_storage: "granted",
      },
    },
    output: {
      channel: "#enterprise-alerts",
      text: "🚨 High Intent Lead Signup: director@quantum-labs.io",
      blocks: [
        {
          type: "section",
          text: {
            type: "mrkdwn",
            text: "*Company Tier:* 250+\n*Source:* Server Edge",
          },
        },
      ],
      cio_event: "enterprise_lead_created",
      latency_overhead: "0.41ms",
    },
    matchedText: "Matched: Enterprise Lead (Slack + CIO)",
  },
  lowval: {
    id: "lowval",
    label: "Small Order ($42)",
    input: {
      event: "OrderCompleted",
      order_value: 42.5,
      currency: "USD",
      email: "guest@webmail.org",
      consent: {
        ad_storage: "denied",
      },
    },
    output: {
      status: "filtered",
      reason: "Value < 150 or consent.ad_storage != granted",
      retained_on_edge: true,
      dispatched_targets: [],
    },
    matchedText: "No rules triggered (Filtered/Consented out)",
  },
};
