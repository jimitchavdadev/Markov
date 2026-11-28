import { TagList } from "../../components/tag-list";
import type { TagRule } from "../../lib/types";

const mockTags: TagRule[] = [
  {
    id: "tag_webhook_01",
    name: "Orders Webhook Dispatcher",
    site_id: "default-site",
    trigger_event: "purchase",
    destination: "webhook",
    enabled: true,
    endpoint_url: "https://api.internal.com/hooks/orders",
  },
  {
    id: "tag_capi_02",
    name: "Meta Conversions API (CAPI)",
    site_id: "default-site",
    trigger_event: "checkout_complete",
    destination: "meta_capi",
    enabled: true,
  },
  {
    id: "tag_slack_03",
    name: "VIP Signup Slack Alert",
    site_id: "default-site",
    trigger_event: "signup",
    destination: "webhook",
    enabled: false,
    endpoint_url: "https://hooks.slack.com/services/...",
  },
];

export default function TagsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">
          Server-Side Tags & Outbound Dispatchers
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Zero-overhead server-side execution. Replaces heavy client GTM container scripts.
        </p>
      </div>

      <TagList tags={mockTags} />
    </div>
  );
}
