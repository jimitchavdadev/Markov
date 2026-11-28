"use client";

import { useState } from "react";
import type { ActiveEngineType } from "./types";

interface EngineSwapModalProps {
  isOpen: boolean;
  currentEngine: ActiveEngineType;
  onClose: () => void;
  onConfirm: () => void;
}

export function EngineSwapModal({
  isOpen,
  currentEngine,
  onClose,
  onConfirm,
}: EngineSwapModalProps) {
  const [isSwitching, setIsSwitching] = useState(false);
  const [swapped, setSwapped] = useState(false);

  if (!isOpen) return null;

  const targetEngineName =
    currentEngine === "postgres" ? "MongoDB Document Store" : "PostgreSQL + SeaORM";
  const sourceEngineName =
    currentEngine === "postgres" ? "PostgreSQL + SeaORM" : "MongoDB Document Store";

  const handleExecute = () => {
    setIsSwitching(true);
    setTimeout(() => {
      setIsSwitching(false);
      setSwapped(true);
      setTimeout(() => {
        setSwapped(false);
        onConfirm();
      }, 700);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-surface-container-lowest/80 backdrop-blur-sm flex items-center justify-center p-space-md animate-fade-in">
      <div className="bg-surface-container-low max-w-lg w-full rounded-xl p-space-md md:p-space-lg shadow-xl border border-surface-container relative">
        <div className="flex items-center justify-between mb-space-md">
          <div className="flex items-center gap-space-xs text-on-surface font-headline-sm text-headline-sm font-semibold">
            <span className="material-symbols-outlined text-secondary text-[22px]">swap_horiz</span>
            <span>Hot-Swap Storage Engine</span>
          </div>
          <button
            onClick={onClose}
            className="text-on-surface-variant hover:text-on-surface p-1 rounded"
            type="button"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <p className="font-body-default text-body-default text-on-surface-variant mb-space-md text-xs leading-relaxed">
          Switching active runtime persistence from <strong className="text-on-surface">{sourceEngineName}</strong> to <strong className="text-on-surface">{targetEngineName}</strong>. In-flight telemetry buffers will seamlessly flush to the newly targeted wire protocol without dropping socket connections.
        </p>

        <div className="bg-surface-container p-space-sm rounded-lg font-code-compact text-code-compact space-y-1.5 mb-space-lg border border-surface-container/60 text-xs">
          <div className="flex justify-between">
            <span className="text-outline">Active Ingestion Queue:</span>
            <span className="text-primary font-medium font-mono">0 queued packets</span>
          </div>
          <div className="flex justify-between">
            <span className="text-outline">WiredTiger / Buffer Target:</span>
            <span className="text-on-surface font-mono">256 MB max allocation</span>
          </div>
          <div className="flex justify-between">
            <span className="text-outline">Expected Switch Latency:</span>
            <span className="text-tertiary font-mono">&lt; 14ms cutover</span>
          </div>
        </div>

        <div className="flex items-center justify-end gap-space-sm">
          <button
            onClick={onClose}
            disabled={isSwitching}
            className="px-space-md py-1.5 rounded bg-surface-container text-on-surface font-code-compact text-code-compact hover:bg-surface-container-high transition-colors border border-surface-container disabled:opacity-50"
            type="button"
          >
            Cancel
          </button>
          <button
            onClick={handleExecute}
            disabled={isSwitching}
            className="px-space-md py-1.5 rounded bg-secondary text-on-secondary font-code-compact text-code-compact font-semibold hover:bg-secondary/90 transition-all flex items-center gap-1.5 shadow-sm disabled:opacity-75"
            type="button"
          >
            {isSwitching && (
              <>
                <span className="material-symbols-outlined text-[16px] animate-spin">refresh</span>
                <span>Switching...</span>
              </>
            )}
            {swapped && (
              <>
                <span className="material-symbols-outlined text-[16px]">check</span>
                <span>Swapped!</span>
              </>
            )}
            {!isSwitching && !swapped && (
              <>
                <span className="material-symbols-outlined text-[16px]">bolt</span>
                <span>Execute Live Switch</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
