"use client";

import { useState } from "react";

export function ContractsHeader() {
  const [persona, setPersona] = useState<"dev" | "marketer">("dev");

  return (
    <div className="relative w-full bg-surface-container-low rounded-lg p-space-sm md:p-space-md mb-space-md shadow-sm overflow-hidden border border-surface-container">
      <div className="absolute -right-12 -top-12 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="relative flex flex-col xl:flex-row xl:items-center justify-between gap-space-sm">
        <div className="flex flex-wrap items-center gap-space-sm">
          <div className="flex items-center gap-space-xs bg-surface-container-highest px-space-sm py-1 rounded">
            <span className="material-symbols-outlined text-[15px] text-primary">terminal</span>
            <span className="font-code-compact text-code-compact text-on-surface font-semibold tracking-wide uppercase">
              Active Persona:
            </span>
            <span className="font-code-compact text-code-compact text-primary font-bold">
              {persona === "dev" ? "Developer Mode (Code-Centric)" : "Marketer UI"}
            </span>
          </div>
          <div className="h-4 w-px bg-surface-container-highest hidden sm:block" />
          <div className="flex items-center gap-space-xs">
            <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_10px_rgba(78,222,163,0.8)]" />
            <span className="font-code-compact text-code-compact text-on-surface-variant hidden md:inline">Schema Sync:</span>
            <code className="font-code-compact text-code-compact text-tertiary bg-surface-container px-space-xs py-0.5 rounded truncate max-w-[280px]">
              GitOps Synced via @markov/tracker v2.4.1
            </code>
          </div>
          <div className="hidden lg:flex items-center gap-1 bg-surface-container px-space-xs py-0.5 rounded">
            <span className="material-symbols-outlined text-[14px] text-primary">shield</span>
            <span className="font-label-caps text-label-caps text-primary tracking-wider uppercase">Zero-Drift Enforced</span>
          </div>
        </div>

        <div className="flex items-center gap-space-sm self-end xl:self-auto">
          <div className="flex items-center bg-surface-container-lowest p-0.5 rounded border border-surface-container">
            <button
              onClick={() => setPersona("dev")}
              className={`px-space-xs sm:px-space-sm py-1 rounded font-code-compact text-code-compact flex items-center gap-1 font-semibold transition-all ${
                persona === "dev"
                  ? "bg-secondary-container text-on-secondary-container"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
              type="button"
            >
              <span className="material-symbols-outlined text-[13px]">code</span>
              &lt;DEV/&gt;
            </button>
            <button
              onClick={() => setPersona("marketer")}
              className={`px-space-xs sm:px-space-sm py-1 rounded font-code-compact text-code-compact flex items-center gap-1 transition-all ${
                persona === "marketer"
                  ? "bg-primary-container text-on-primary-container font-semibold"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
              type="button"
            >
              <span className="material-symbols-outlined text-[13px]">view_quilt</span>
              Marketer UI
            </button>
          </div>
          <button
            onClick={() => alert("Deploying schema v2.4.2 to all edge worker clusters...")}
            className="bg-primary text-on-primary font-body-emphasis text-body-emphasis px-space-sm sm:px-space-md py-1 rounded flex items-center gap-space-xs hover:opacity-90 transition-opacity whitespace-nowrap shadow-sm"
            type="button"
          >
            <span className="material-symbols-outlined text-[16px]">sync_alt</span>
            <span>Deploy Schema v2.4.2</span>
          </button>
        </div>
      </div>
    </div>
  );
}
