"use client";

import { useState } from "react";

export function SidebarEngineBox() {
  const [activeEngine, setActiveEngine] = useState<"sql" | "mongo">("sql");
  const [copied, setCopied] = useState(false);

  const copyScript = () => {
    try {
      navigator.clipboard.writeText('<script src="https://markov.io/m.js" async></script>');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  return (
    <div className="p-space-sm bg-surface-container-low flex flex-col gap-space-sm border-t border-surface-container">
      <div className="bg-surface-container p-space-sm rounded flex flex-col gap-space-xs border border-surface-container">
        <div className="flex items-center justify-between">
          <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">
            Active Engine
          </span>
          <button
            type="button"
            onClick={() => setActiveEngine(activeEngine === "sql" ? "mongo" : "sql")}
            className="font-code-compact text-code-compact text-secondary hover:text-on-surface cursor-pointer"
          >
            Switch to {activeEngine === "sql" ? "Mongo" : "Postgres"}
          </button>
        </div>
        <div className="flex items-center gap-space-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
          <span className="font-code-default text-code-default text-on-surface font-medium">
            {activeEngine === "sql" ? "ClickHouse + Postgres" : "MongoDB Sharded"}
          </span>
        </div>
      </div>

      <div className="bg-surface-container p-space-sm rounded flex flex-col gap-space-xs border border-surface-container">
        <div className="flex items-center justify-between">
          <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">
            Client Script Tag
          </span>
          <span className="font-code-compact text-code-compact text-primary">&lt;3kB gzip</span>
        </div>
        <div className="flex items-center justify-between bg-surface-container-lowest px-space-sm py-1 rounded border border-surface-container">
          <code className="font-code-compact text-code-compact text-tertiary truncate">
            &lt;script src=&quot;https://markov.io/m.js&quot; async&gt;&lt;/script&gt;
          </code>
          <button
            onClick={copyScript}
            className="text-on-surface-variant hover:text-primary transition-colors flex items-center pl-space-xs"
            type="button"
            title="Copy script snippet"
          >
            <span className="material-symbols-outlined text-[14px]">
              {copied ? "check" : "content_copy"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
