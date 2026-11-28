"use client";

import { useState } from "react";
import type { ContractDefinition } from "./types";

interface SchemaInspectorProps {
  contract: ContractDefinition;
}

export function SchemaInspector({ contract }: SchemaInspectorProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(contract.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const codeLines = contract.code.split("\n");

  return (
    <div className="lg:col-span-7 bg-surface-container-low rounded-lg p-space-md flex flex-col gap-space-sm shadow-sm border border-surface-container">
      {/* Inspector Top Bar */}
      <div className="flex flex-wrap items-center justify-between pb-space-xs gap-2">
        <div className="flex items-center gap-space-sm">
          <div className="bg-surface-container-highest px-space-sm py-1 rounded flex items-center gap-1.5 border border-surface-container">
            <span className="material-symbols-outlined text-[16px] text-tertiary">
              data_object
            </span>
            <span className="font-headline-sm text-headline-sm text-on-surface font-semibold">
              {contract.title}
            </span>
          </div>
          <span className="font-label-caps text-label-caps bg-primary/10 text-primary px-2 py-0.5 rounded border border-primary/20">
            Strict Static & Dynamic Typing
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={handleCopy}
            className="bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface px-space-sm py-1 rounded font-code-compact text-code-compact flex items-center gap-1 transition-colors border border-surface-container"
            type="button"
          >
            <span className="material-symbols-outlined text-[14px]">
              {copied ? "done" : "content_copy"}
            </span>
            {copied ? "Copied!" : "Copy TS"}
          </button>
          <span className="font-code-compact text-code-compact text-on-surface-variant px-1 font-mono">
            1.8 kB
          </span>
        </div>
      </div>

      {/* Code Editor Box with Line Numbers */}
      <div className="bg-surface-container-lowest rounded p-space-sm md:p-space-md font-code-default text-code-default leading-relaxed overflow-x-auto shadow-inner border border-surface-container text-on-surface max-h-[500px]">
        <div className="grid grid-cols-[28px_1fr] gap-space-sm font-mono">
          {/* Line Numbers */}
          <div className="select-none text-right text-on-surface-variant/40 space-y-0.5 text-xs">
            {codeLines.map((_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>

          {/* Code Text with Syntax Elements */}
          <pre className="text-on-surface leading-relaxed text-xs overflow-x-auto whitespace-pre font-mono">
            {contract.code}
          </pre>
        </div>
      </div>

      {/* Rules Metadata Footer Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-xs pt-space-xs">
        <div className="bg-surface-container p-space-xs rounded flex items-center gap-1.5 border border-surface-container">
          <span className="material-symbols-outlined text-[15px] text-primary">
            do_not_disturb_on
          </span>
          <span className="font-code-compact text-code-compact text-on-surface-variant truncate">
            Strict mode: Unknown properties dropped
          </span>
        </div>
        <div className="bg-surface-container p-space-xs rounded flex items-center gap-1.5 border border-surface-container">
          <span className="material-symbols-outlined text-[15px] text-tertiary">
            memory
          </span>
          <span className="font-code-compact text-code-compact text-on-surface-variant truncate">
            Static parse overhead: ~0.08ms
          </span>
        </div>
        <div className="bg-surface-container p-space-xs rounded flex items-center gap-1.5 border border-surface-container">
          <span className="material-symbols-outlined text-[15px] text-secondary">
            encrypted
          </span>
          <span className="font-code-compact text-code-compact text-on-surface-variant truncate">
            Client-side hash: BLAKE3 (Wasm)
          </span>
        </div>
      </div>
    </div>
  );
}
