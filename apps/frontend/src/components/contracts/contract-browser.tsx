"use client";

import { useState, useMemo } from "react";
import type { ContractDefinition } from "./types";

interface ContractBrowserProps {
  contracts: ContractDefinition[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function ContractBrowser({
  contracts,
  selectedId,
  onSelect,
}: ContractBrowserProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    if (!searchQuery.trim()) return contracts;
    const q = searchQuery.toLowerCase();
    return contracts.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.version.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
    );
  }, [contracts, searchQuery]);

  return (
    <div className="lg:col-span-5 bg-surface-container-low rounded-lg p-space-md flex flex-col gap-space-sm shadow-sm border border-surface-container">
      {/* Search Bar */}
      <div className="flex items-center justify-between gap-space-xs pb-space-xs">
        <div className="relative flex-1">
          <span className="material-symbols-outlined absolute left-2.5 top-2 text-[16px] text-on-surface-variant">
            search
          </span>
          <input
            className="w-full bg-surface-container-lowest text-on-surface text-body-default font-body-default pl-8 pr-space-sm py-1.5 rounded focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-on-surface-variant/50 border border-surface-container"
            placeholder="Filter typed events (e.g. Order, Telemetry)..."
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <button
          className="bg-surface-container hover:bg-surface-container-high text-on-surface px-space-sm py-1.5 rounded text-code-compact font-code-compact flex items-center gap-1 transition-colors border border-surface-container"
          type="button"
          onClick={() => setSearchQuery("")}
        >
          <span className="material-symbols-outlined text-[14px]">tune</span>
          Filter
        </button>
      </div>

      {/* Contract Items List */}
      <div className="flex flex-col gap-1.5 max-h-[520px] overflow-y-auto">
        {filtered.map((item) => {
          const isSelected = item.id === selectedId;
          return (
            <div
              key={item.id}
              onClick={() => onSelect(item.id)}
              className={`cursor-pointer rounded p-space-sm transition-all border ${
                isSelected
                  ? "bg-surface-container-high border-primary/40 shadow-sm"
                  : "bg-surface-container border-transparent hover:bg-surface-container-high"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      item.isWarning ? "bg-tertiary" : "bg-primary"
                    }`}
                  />
                  <span className="font-code-default text-code-default text-on-surface font-semibold">
                    {item.name}
                  </span>
                </div>
                <span className="font-label-caps text-label-caps bg-primary/10 text-primary px-1.5 py-0.5 rounded border border-primary/20">
                  {item.version}
                </span>
              </div>
              <div className="flex items-center justify-between font-code-compact text-code-compact text-on-surface-variant">
                <span className="truncate pr-2">{item.fieldsSummary}</span>
                <span
                  className={
                    item.isWarning ? "text-tertiary font-medium" : "text-primary font-medium"
                  }
                >
                  {item.statusText}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Git Tag & Diff */}
      <div className="bg-surface-container-lowest/60 p-space-sm rounded mt-space-xs flex items-center justify-between border border-surface-container">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[16px] text-on-surface-variant">
            commit
          </span>
          <span className="font-code-compact text-code-compact text-on-surface-variant">
            Latest git tag: <span className="text-on-surface font-mono">git:8e1f57</span>
          </span>
        </div>
        <button
          onClick={() => alert("Showing git diff against main: 0 breaking schema changes staged.")}
          className="font-code-compact text-code-compact text-secondary hover:underline flex items-center gap-0.5"
          type="button"
        >
          Full Schema Diff
          <span className="material-symbols-outlined text-[12px]">open_in_new</span>
        </button>
      </div>
    </div>
  );
}
