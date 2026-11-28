import type { CollectorStats, ApiHealthResponse, StoredEvent, TagRule } from "./types";

const BASE_URL = process.env.NEXT_PUBLIC_COLLECTOR_URL || "http://127.0.0.1:8080";

export async function fetchStats(siteId = "default-site"): Promise<CollectorStats> {
  try {
    const res = await fetch(`${BASE_URL}/api/v1/stats?site_id=${siteId}`, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch {
    return { total_events: 0, buffer_queued: 0, uptime_seconds: 0, db_type: "unknown" };
  }
}

export async function fetchHealth(): Promise<ApiHealthResponse> {
  try {
    const res = await fetch(`${BASE_URL}/api/v1/health`, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch {
    return { status: "offline", service: "markov-collector", version: "0.1.0" };
  }
}

export async function fetchEvents(siteId = "default-site", limit = 50): Promise<StoredEvent[]> {
  try {
    const res = await fetch(`${BASE_URL}/api/v1/events?site_id=${siteId}&limit=${limit}`, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : data.events || [];
  } catch {
    return [];
  }
}

export async function fetchTags(siteId = "default-site"): Promise<TagRule[]> {
  try {
    const res = await fetch(`${BASE_URL}/api/v1/tags?site_id=${siteId}`, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    if (!Array.isArray(data)) return [];
    return data.map((d: any) => ({
      id: d.tag_id,
      name: d.name,
      site_id: d.site_id,
      trigger_event: d.trigger?.event_name || "*",
      destination: d.destination?.type || "webhook",
      enabled: d.enabled,
      endpoint_url: d.destination?.url || undefined,
    }));
  } catch {
    return [];
  }
}

export async function createTag(tag: Partial<TagRule>): Promise<boolean> {
  try {
    const res = await fetch(`${BASE_URL}/api/v1/tags`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        site_id: tag.site_id || "default-site",
        name: tag.name,
        enabled: tag.enabled ?? true,
        trigger_event: tag.trigger_event,
        destination_type: tag.destination || "webhook",
        endpoint_url: tag.endpoint_url,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function deleteTag(siteId: string, tagId: string): Promise<boolean> {
  try {
    const res = await fetch(`${BASE_URL}/api/v1/tags/${tagId}?site_id=${siteId}`, {
      method: "DELETE",
    });
    return res.ok;
  } catch {
    return false;
  }
}
