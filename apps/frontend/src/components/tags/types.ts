export interface TriggerRuleItem {
  id: string;
  name: string;
  status: "Live" | "Active";
  firedCountText: string;
  hashMode: string;
  icon: string;
  conditions: Array<{
    field: string;
    operator: string;
    value: string;
    isFirst?: boolean;
  }>;
  targets: Array<{
    name: string;
    subtext: string;
    icon: string;
    color: string;
  }>;
}

export interface DestinationConnectorItem {
  id: string;
  name: string;
  iconText: string;
  iconName?: string;
  reqPerSec: string;
  latencyText: string;
  statusText: string;
  substatus: string;
  colorClass: string;
}

export interface SimulationScenario {
  id: "order" | "lead" | "lowval";
  label: string;
  input: Record<string, unknown>;
  output: Record<string, unknown>;
  matchedText: string;
}
