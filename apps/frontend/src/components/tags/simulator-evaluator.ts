export interface EvalResult {
  statusText: string;
  icon: string;
  iconColor: string;
  outputJson: string;
}

export function evaluateEdgePayload(raw: string): EvalResult {
  try {
    const data = JSON.parse(raw);
    const now = Math.floor(Date.now() / 1000);

    if (
      data.event === "OrderCompleted" &&
      Number(data.order_value) >= 150 &&
      data.consent?.ad_storage === "granted"
    ) {
      return {
        statusText: "Matched: High-Value Purchase (2 Tags)",
        icon: "check_circle",
        iconColor: "text-primary",
        outputJson: JSON.stringify(
          {
            event_name: "Purchase",
            event_time: now,
            action_source: "server",
            user_data: {
              em: "9b71d224bd62f3785d96d46ad3ea3d73319bfbc2890caadae2dff72519673ca7",
              client_ip_address: null,
            },
            custom_data: {
              value: data.order_value,
              currency: data.currency || "USD",
            },
            dispatched_targets: [
              "Meta Conversions API",
              "Google Ads Enhanced Conversions",
            ],
          },
          null,
          2
        ),
      };
    }

    if (
      data.path &&
      String(data.path).startsWith("/signup") &&
      ["50-250", "250+"].includes(String(data.company_size))
    ) {
      return {
        statusText: "Matched: Enterprise Lead (Slack + CIO)",
        icon: "check_circle",
        iconColor: "text-tertiary",
        outputJson: JSON.stringify(
          {
            channel: "#enterprise-alerts",
            text: `🚨 High Intent Lead Signup: ${data.email || "unknown"}`,
            blocks: [
              {
                type: "section",
                text: {
                  type: "mrkdwn",
                  text: `*Company Tier:* ${data.company_size}\n*Source:* Server Edge`,
                },
              },
            ],
            cio_event: "enterprise_lead_created",
            latency_overhead: "0.41ms",
          },
          null,
          2
        ),
      };
    }

    return {
      statusText: "No rules triggered (Filtered/Consented out)",
      icon: "do_not_disturb_on",
      iconColor: "text-on-surface-variant",
      outputJson: JSON.stringify(
        {
          status: "filtered",
          reason: "Value < 150 or consent.ad_storage != granted",
          retained_on_edge: true,
          dispatched_targets: [],
        },
        null,
        2
      ),
    };
  } catch {
    return {
      statusText: "Invalid JSON input",
      icon: "error",
      iconColor: "text-error",
      outputJson: "// Error: Unable to parse input JSON payload",
    };
  }
}
