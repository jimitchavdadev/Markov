"use client";

import type { TelemetryEvent } from "./types";

interface IngestionTableProps {
  events: TelemetryEvent[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  rowsPerSec?: number;
}

export function StitchIngestionTable({
  events,
  selectedIndex,
  onSelect,
  rowsPerSec = 32,
}: IngestionTableProps) {
  return (
    <div className="lg:col-span-7 bg-surface-container-low rounded overflow-hidden shadow-sm flex flex-col">
      <div className="px-space-md py-space-sm bg-surface-container flex items-center justify-between">
        <div className="flex items-center gap-space-xs">
          <span className="material-symbols-outlined text-[18px] text-primary">
            dynamic_feed
          </span>
          <span className="font-headline-sm text-headline-sm text-on-surface font-semibold">
            Real-Time Ingestion Pipe
          </span>
          <span className="px-1.5 py-0.5 rounded bg-surface-container-highest font-code-compact text-code-compact text-primary">
            {rowsPerSec} rows/s
          </span>
        </div>
        <span className="font-code-compact text-code-compact text-on-surface-variant">
          Auto-scrolling lock: ON
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-container-low font-label-caps text-label-caps text-on-surface-variant uppercase">
              <th className="px-space-sm py-2">Timestamp</th>
              <th className="px-space-sm py-2">Event Schema</th>
              <th className="px-space-sm py-2">Blake3 Salt Hash</th>
              <th className="px-space-sm py-2">Origin</th>
              <th className="px-space-sm py-2">Consent</th>
              <th className="px-space-sm py-2 text-right">Edge Dispatch</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-container">
            {events.map((evt, idx) => {
              const isSelected = idx === selectedIndex;
              const nameColor =
                evt.type === "primary"
                  ? "text-primary font-medium"
                  : evt.type === "secondary"
                  ? "text-secondary font-medium"
                  : "text-on-surface font-medium";

              return (
                <tr
                  key={`${evt.id}-${idx}`}
                  onClick={() => onSelect(idx)}
                  className={`cursor-pointer transition-colors ${
                    isSelected
                      ? "bg-surface-container hover:bg-surface-container-high"
                      : "hover:bg-surface-container-high"
                  }`}
                >
                  <td className="px-space-sm py-1.5 font-code-compact text-code-compact text-tertiary">
                    {evt.timestamp}
                  </td>
                  <td className="px-space-sm py-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className={`font-code-default text-code-default ${nameColor}`}>
                        {evt.name}
                      </span>
                      <span className="bg-surface-container-highest text-primary px-1 rounded font-code-compact text-code-compact">
                        {evt.schemaVersion}
                      </span>
                    </div>
                  </td>
                  <td className="px-space-sm py-1.5 font-code-compact text-code-compact text-on-surface-variant font-mono">
                    {evt.hash}
                  </td>
                  <td className="px-space-sm py-1.5">
                    <span className="px-1.5 py-0.5 rounded bg-surface-container-highest font-code-compact text-code-compact text-on-surface">
                      {evt.origin}
                    </span>
                  </td>
                  <td className="px-space-sm py-1.5 font-code-compact text-code-compact">
                    <span
                      className={
                        evt.consent.analytics
                          ? "text-primary font-medium"
                          : "text-error"
                      }
                    >
                      A:{evt.consent.analytics ? "Granted" : "Denied"}
                    </span>{" "}
                    <span
                      className={
                        evt.consent.marketing ? "text-primary" : "text-error"
                      }
                    >
                      M:{evt.consent.marketing ? "Granted" : "Denied"}
                    </span>
                  </td>
                  <td className="px-space-sm py-1.5 text-right font-code-compact text-code-compact text-primary">
                    {evt.dispatchCount}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="px-space-md py-space-xs bg-surface-container-low flex items-center justify-between font-code-compact text-code-compact text-on-surface-variant border-t border-surface-container">
        <span>Streaming buffer: 500 recent events in ring memory</span>
        <span className="text-primary">
          Ingestion Engine: SeaORM Async Worker Pool
        </span>
      </div>
    </div>
  );
}
