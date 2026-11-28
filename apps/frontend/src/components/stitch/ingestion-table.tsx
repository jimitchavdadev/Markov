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
    <div className="xl:col-span-7 bg-surface-container-low rounded overflow-hidden shadow-sm flex flex-col w-full border border-surface-container">
      <div className="px-space-md py-space-sm bg-surface-container flex items-center justify-between border-b border-surface-container">
        <div className="flex items-center gap-space-xs">
          <span className="material-symbols-outlined text-[18px] text-primary">
            dynamic_feed
          </span>
          <span className="font-headline-sm text-headline-sm text-on-surface font-semibold">
            Real-Time Ingestion Pipe
          </span>
          <span className="px-1.5 py-0.5 rounded bg-surface-container-highest font-code-compact text-code-compact text-primary font-mono">
            {rowsPerSec} rows/s
          </span>
        </div>
        <span className="font-code-compact text-code-compact text-on-surface-variant hidden sm:inline">
          Auto-scrolling: ON
        </span>
      </div>

      <div className="overflow-x-auto w-full">
        <table className="w-full text-left border-collapse min-w-[500px]">
          <thead>
            <tr className="bg-surface-container-low font-label-caps text-label-caps text-on-surface-variant uppercase border-b border-surface-container">
              <th className="px-3 py-2">Timestamp</th>
              <th className="px-3 py-2">Event Schema</th>
              <th className="px-3 py-2">Blake3 Salt Hash</th>
              <th className="px-3 py-2">Origin</th>
              <th className="px-3 py-2">Consent</th>
              <th className="px-3 py-2 text-right">Edge Dispatch</th>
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
                      ? "bg-surface-container-high"
                      : "hover:bg-surface-container"
                  }`}
                >
                  <td className="px-3 py-2 font-code-compact text-code-compact text-tertiary whitespace-nowrap">
                    {evt.timestamp}
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-1.5 whitespace-nowrap">
                      <span className={`font-code-default text-code-default ${nameColor}`}>
                        {evt.name}
                      </span>
                      <span className="bg-surface-container-highest text-primary px-1 rounded font-code-compact text-code-compact">
                        {evt.schemaVersion}
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-2 font-code-compact text-code-compact text-on-surface-variant font-mono whitespace-nowrap">
                    {evt.hash}
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap">
                    <span className="px-1.5 py-0.5 rounded bg-surface-container-highest font-code-compact text-code-compact text-on-surface">
                      {evt.origin}
                    </span>
                  </td>
                  <td className="px-3 py-2 font-code-compact text-code-compact whitespace-nowrap">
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
                        evt.consent.marketing ? "text-primary font-medium" : "text-error"
                      }
                    >
                      M:{evt.consent.marketing ? "Granted" : "Denied"}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-right font-code-compact text-code-compact text-primary whitespace-nowrap">
                    {evt.dispatchCount}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="px-space-md py-space-xs bg-surface-container-low flex flex-wrap items-center justify-between gap-1 font-code-compact text-code-compact text-on-surface-variant border-t border-surface-container">
        <span>500 events in ring buffer</span>
        <span className="text-primary truncate">
          SeaORM Async Pool
        </span>
      </div>
    </div>
  );
}
