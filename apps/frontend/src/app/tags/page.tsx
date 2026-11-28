import { fetchTags } from "../../lib/api-client";
import { TagManagerClient } from "../../components/tag-manager-client";
import { DualModeGuide } from "../../components/dual-mode-guide";
import type { TagRule } from "../../lib/types";

export const dynamic = "force-dynamic";

const fallbackTags: TagRule[] = [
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
];

export default async function TagsPage() {
  const serverTags = await fetchTags("default-site");
  const tags = serverTags.length > 0 ? serverTags : fallbackTags;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">
          Tag Studio & Dual-Mode Configuration
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Supports both Code-First Developer tracking and Classic No-Code UI Tag Management.
        </p>
      </div>

      <DualModeGuide />

      <TagManagerClient initialTags={tags} siteId="default-site" />
    </div>
  );
}
