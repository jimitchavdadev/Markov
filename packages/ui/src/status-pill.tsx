import type { FC } from "react";
import type { StatusState } from "./types";

export interface StatusPillProps {
  status: StatusState;
  label?: string;
  className?: string;
}

const statusConfigs: Record<StatusState, { dot: string; text: string; defaultLabel: string }> = {
  online: { dot: "bg-emerald-400", text: "text-emerald-400", defaultLabel: "Online" },
  offline: { dot: "bg-rose-400", text: "text-rose-400", defaultLabel: "Offline" },
  connecting: { dot: "bg-amber-400 animate-pulse", text: "text-amber-400", defaultLabel: "Connecting" },
  warning: { dot: "bg-orange-400", text: "text-orange-400", defaultLabel: "Degraded" },
};

export const StatusPill: FC<StatusPillProps> = ({ status, label, className = "" }) => {
  const config = statusConfigs[status];
  const displayLabel = label || config.defaultLabel;

  return (
    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-medium ${config.text} ${className}`}>
      <span className={`w-2 h-2 rounded-full ${config.dot}`} />
      <span>{displayLabel}</span>
    </div>
  );
};
