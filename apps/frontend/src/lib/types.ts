export interface CollectorStats {
  total_events: number;
  buffer_queued: number;
  uptime_seconds: number;
  db_type: string;
  storage_bytes?: number;
}

export interface ApiHealthResponse {
  status: string;
  service: string;
  version: string;
}

export interface StoredEvent {
  id: string;
  site_id: string;
  event_name: string;
  timestamp: string;
  anon_ip_hash: string;
  payload?: Record<string, unknown>;
}

export interface TagRule {
  id: string;
  name: string;
  site_id: string;
  trigger_event: string;
  destination: string;
  enabled: boolean;
  endpoint_url?: string;
}
