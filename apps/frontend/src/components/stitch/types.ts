export interface DestinationTarget {
  name: string;
  status: string;
  isFiltered?: boolean;
}

export interface TelemetryEvent {
  id: string;
  timestamp: string;
  name: string;
  schemaVersion: string;
  hash: string;
  origin: string;
  consent: {
    analytics: boolean;
    marketing: boolean;
  };
  dispatchCount: string;
  type: "primary" | "secondary" | "neutral";
  broker: string;
  latency: string;
  geo: string;
  schemaValidation: string;
  rawIp: string;
  ephemeralSalt: string;
  derivedHash: string;
  destinations: DestinationTarget[];
  rawPayload: Record<string, unknown>;
}
