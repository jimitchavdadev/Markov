"use client";

import Link from "next/link";
import { useState } from "react";

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function StitchSidebar({ isOpen = false, onClose }: SidebarProps) {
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
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm"
        />
      )}
      <aside
        className={`fixed left-0 top-0 h-full w-72 bg-surface-container-lowest z-50 flex flex-col justify-between shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-r border-surface-container transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="flex flex-col flex-1 overflow-y-auto">
          <div className="h-14 px-margin flex items-center justify-between bg-surface-container-low border-b border-surface-container">
            <div className="flex items-center gap-space-sm">
              <div className="w-8 h-8 rounded bg-gradient-to-tr from-primary to-tertiary flex items-center justify-center font-bold text-on-primary">
                ⚡
              </div>
              <div className="flex flex-col">
                <span className="font-headline-sm text-headline-sm text-on-surface font-semibold tracking-tight">
                  Markov
                </span>
                <span className="font-code-compact text-code-compact text-primary">
                  v2.8.4-edge-hybrid
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="md:hidden text-on-surface-variant hover:text-on-surface p-1 rounded"
              type="button"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>

          <div className="p-space-sm">
            <div className="mb-space-md">
              <span className="px-space-sm font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider block mb-space-xs">
                Telemetry & Ingestion
              </span>
              <nav className="flex flex-col gap-0.5">
                <Link href="/" className="flex items-center gap-space-sm px-space-sm py-1.5 rounded transition-all bg-surface-container-high text-primary font-body-emphasis">
                  <span className="material-symbols-outlined text-[18px]">stream</span>
                  <span className="font-body-default text-body-default">Live Stream</span>
                </Link>
                <Link href="/events" className="flex items-center gap-space-sm px-space-sm py-1.5 rounded text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all">
                  <span className="material-symbols-outlined text-[18px]">schema</span>
                  <span className="font-body-default text-body-default">Event Contracts & Schemas</span>
                </Link>
                <Link href="/tags" className="flex items-center gap-space-sm px-space-sm py-1.5 rounded text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all">
                  <span className="material-symbols-outlined text-[18px]">dynamic_form</span>
                  <span className="font-body-default text-body-default">Pipeline Middleware</span>
                </Link>
                <Link href="/health" className="flex items-center gap-space-sm px-space-sm py-1.5 rounded text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all">
                  <span className="material-symbols-outlined text-[18px]">hub</span>
                  <span className="font-body-default text-body-default">Ingestion Bus / Kafka</span>
                </Link>
              </nav>
            </div>

            <div className="mb-space-md">
              <span className="px-space-sm font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider block mb-space-xs">
                Server-Side Tag Manager
              </span>
              <nav className="flex flex-col gap-0.5">
                <Link href="/tags" className="flex items-center gap-space-sm px-space-sm py-1.5 rounded text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all">
                  <span className="material-symbols-outlined text-[18px]">bolt</span>
                  <span className="font-body-default text-body-default">Trigger Rules</span>
                </Link>
                <Link href="/events" className="flex items-center gap-space-sm px-space-sm py-1.5 rounded text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all">
                  <span className="material-symbols-outlined text-[18px]">webhook</span>
                  <span className="font-body-default text-body-default">Edge Dispatchers</span>
                </Link>
                <Link href="/tags" className="flex items-center gap-space-sm px-space-sm py-1.5 rounded text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all">
                  <span className="material-symbols-outlined text-[18px]">swap_horiz</span>
                  <span className="font-body-default text-body-default">Destination Catalog</span>
                </Link>
              </nav>
            </div>

            <div>
              <span className="px-space-sm font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider block mb-space-xs">
                Observability & Health
              </span>
              <nav className="flex flex-col gap-0.5">
                <Link href="/health" className="flex items-center gap-space-sm px-space-sm py-1.5 rounded text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all">
                  <span className="material-symbols-outlined text-[18px]">lock_reset</span>
                  <span className="font-body-default text-body-default">Cryptographic Privacy</span>
                </Link>
                <Link href="/health" className="flex items-center gap-space-sm px-space-sm py-1.5 rounded text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all">
                  <span className="material-symbols-outlined text-[18px]">database</span>
                  <span className="font-body-default text-body-default">Storage Engine</span>
                </Link>
              </nav>
            </div>
          </div>
        </div>

        <div className="p-space-sm bg-surface-container-low flex flex-col gap-space-sm border-t border-surface-container">
          <div className="bg-surface-container p-space-sm rounded flex flex-col gap-space-xs">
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
                {activeEngine === "sql" ? "PostgreSQL + Redis" : "MongoDB Sharded"}
              </span>
            </div>
          </div>

          <div className="bg-surface-container p-space-sm rounded flex flex-col gap-space-xs">
            <div className="flex items-center justify-between">
              <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">
                Client Script Tag
              </span>
              <span className="font-code-compact text-code-compact text-primary">1.2kB gzip</span>
            </div>
            <div className="flex items-center justify-between bg-surface-container-lowest px-space-sm py-1 rounded">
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
      </aside>
    </>
  );
}
