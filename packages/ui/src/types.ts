import type { ReactNode } from "react";

export type BadgeVariant = "success" | "warning" | "error" | "neutral" | "info" | "primary";

export type StatusState = "online" | "offline" | "connecting" | "warning";

export interface MetricItem {
  label: string;
  value: string | number;
  change?: string;
  trend?: "up" | "down" | "neutral";
  description?: string;
}

export interface EventItem {
  id: string;
  eventName: string;
  siteId: string;
  timestamp: string;
  anonIpHash: string;
  payload?: Record<string, unknown>;
}

export interface TagItem {
  id: string;
  name: string;
  triggerEvent: string;
  destination: string;
  enabled: boolean;
  evalCount: number;
}

export interface BaseProps {
  className?: string;
  children?: ReactNode;
}
