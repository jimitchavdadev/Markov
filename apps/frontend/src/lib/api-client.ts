import type { CollectorStats, ApiHealthResponse, StoredEvent } from "./types";

const BASE_URL = process.env.NEXT_PUBLIC_COLLECTOR_URL || "http://127.0.0.1:8080";

export async function fetchStats(siteId = "default-site"): Promise<CollectorStats> {
  try {
    const res = await fetch(`${BASE_URL}/api/v1/stats?site_id=${siteId}`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch {
    return {
      total_events: 0,
      buffer_queued: 0,
      uptime_seconds: 0,
      db_type: "unknown",
    };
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
    const res = await fetch(`${BASE_URL}/api/v1/events?site_id=${siteId}&limit=${limit}`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : data.events || [];
  } catch {
    return [];
  }
}
