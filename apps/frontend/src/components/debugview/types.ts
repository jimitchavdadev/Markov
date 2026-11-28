export interface DebugEvent {
  id: string;
  name: string;
  timestamp: string;
  relativeSeconds: number;
  isConversion: boolean;
  validationStatus: "valid" | "warning" | "error";
  parameters: Record<string, string | number | boolean>;
  userProperties: Record<string, string | number>;
}

export interface DebugDevice {
  id: string;
  name: string;
  ipHash: string;
  os: string;
  browser: string;
  active: boolean;
}
