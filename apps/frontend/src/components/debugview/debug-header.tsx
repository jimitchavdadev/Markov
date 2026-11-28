"use client";

import type { DebugDevice } from "./types";

interface DebugHeaderProps {
  devices: DebugDevice[];
  selectedDeviceId: string;
  onSelectDevice: (id: string) => void;
  isPaused: boolean;
  onTogglePause: () => void;
  onClearStream: () => void;
}

export function DebugHeader({
  devices,
  selectedDeviceId,
  onSelectDevice,
  isPaused,
  onTogglePause,
  onClearStream,
}: DebugHeaderProps) {
  return (
    <div className="flex flex-col gap-space-md mb-space-md bg-surface-container-low p-space-md md:p-space-lg rounded-xl shadow-sm border border-surface-container">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-space-sm">
        <div>
          <div className="flex items-center gap-space-xs mb-1">
            <span className="font-label-caps text-label-caps text-primary uppercase tracking-wider">
              Developer QA &amp; Validation Stream
            </span>
            <span className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-primary/10 text-primary font-code-compact text-code-compact border border-primary/20">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
              Live Debug Stream Active
            </span>
          </div>
          <h1 className="font-headline-md text-headline-md text-on-surface font-semibold tracking-tight">
            DebugView: Real-Time Event &amp; Contract Inspector
          </h1>
          <p className="font-body-muted text-body-muted text-on-surface-variant text-xs mt-0.5 leading-relaxed">
            Verify client-side tag execution, parameter payloads, and Zod contract conformance in real-time as events stream from target devices.
          </p>
        </div>

        <div className="flex items-center gap-space-xs flex-wrap shrink-0">
          <div className="flex items-center bg-surface-container px-2 py-1.5 rounded-lg border border-surface-container font-code-compact text-code-compact text-xs">
            <span className="text-on-surface-variant mr-2">Target Device:</span>
            <select
              value={selectedDeviceId}
              onChange={(e) => onSelectDevice(e.target.value)}
              className="bg-transparent text-primary font-semibold outline-none cursor-pointer"
            >
              {devices.map((d) => (
                <option key={d.id} value={d.id} className="bg-surface text-on-surface">
                  {d.name} ({d.ipHash.slice(0, 14)}...)
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={onTogglePause}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-code-compact text-code-compact text-xs transition-colors border ${
              isPaused
                ? "bg-amber-400/20 text-amber-300 border-amber-400/30"
                : "bg-surface-container hover:bg-surface-container-high text-on-surface border-surface-container"
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">
              {isPaused ? "play_arrow" : "pause"}
            </span>
            <span>{isPaused ? "Resume" : "Pause Stream"}</span>
          </button>

          <button
            type="button"
            onClick={onClearStream}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface text-xs font-code-compact border border-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]">delete_sweep</span>
            <span>Clear</span>
          </button>
        </div>
      </div>
    </div>
  );
}
