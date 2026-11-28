"use client";

import { useState } from "react";

export function StorageHeaderActions() {
  const [pruneStatus, setPruneStatus] = useState<"idle" | "running" | "done">("idle");
  const [syncStatus, setSyncStatus] = useState<"idle" | "running" | "done">("idle");

  const triggerPrune = () => {
    if (pruneStatus !== "idle") return;
    if (confirm("Execute emergency prune of temporary tag dispatches older than 7 days?")) {
      setPruneStatus("running");
      setTimeout(() => {
        setPruneStatus("done");
        setTimeout(() => setPruneStatus("idle"), 2400);
      }, 1000);
    }
  };

  const triggerSync = () => {
    if (syncStatus !== "idle") return;
    setSyncStatus("running");
    setTimeout(() => {
      setSyncStatus("done");
      setTimeout(() => setSyncStatus("idle"), 2400);
    }, 1200);
  };

  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm bg-surface-container-lowest p-space-md md:p-space-lg rounded-xl shadow-sm border border-surface-container">
      <div className="max-w-4xl">
        <div className="flex items-center gap-space-xs mb-1 flex-wrap">
          <span className="font-label-caps text-label-caps text-primary uppercase tracking-wider">
            Subsystem 02 // Polyglot Persistence
          </span>
          <span className="px-1.5 py-0.5 rounded bg-surface-container-highest text-on-surface font-code-compact text-code-compact border border-surface-container">
            Sandbox Test Profile
          </span>
          <span className="px-1.5 py-0.5 rounded bg-primary/10 text-primary font-code-compact text-code-compact border border-primary/20">
            Production: Multi-TB Uncapped
          </span>
        </div>
        <h2 className="font-headline-md text-headline-md text-on-surface font-semibold tracking-tight">
          Storage Engine &amp; 1GB Sandbox Cap Allocation
        </h2>
        <p className="font-body-muted text-body-muted text-on-surface-variant max-w-2xl mt-0.5 leading-relaxed">
          The 1GB cap is a developer sandbox test bench for verifying predictive eviction under hard constraints. Production analytics persistence scales horizontally across multi-TB ClickHouse and Parquet lakes without storage caps.
        </p>
      </div>

      <div className="flex items-center gap-space-xs shrink-0 self-start md:self-auto flex-wrap">
        <button
          onClick={triggerSync}
          disabled={syncStatus === "running"}
          className="flex items-center gap-1.5 px-space-md py-1.5 rounded bg-surface-container-low hover:bg-surface-container text-on-surface font-code-compact text-code-compact transition-colors border border-surface-container"
          type="button"
        >
          <span className={`material-symbols-outlined text-[16px] text-tertiary ${syncStatus === "running" ? "animate-spin" : ""}`}>
            {syncStatus === "done" ? "cloud_done" : "cloud_upload"}
          </span>
          <span>{syncStatus === "running" ? "Syncing S3..." : syncStatus === "done" ? "Snapshot Synced" : "S3 / Cold Archive"}</span>
        </button>

        <button
          onClick={triggerPrune}
          disabled={pruneStatus === "running"}
          className="flex items-center gap-1.5 px-space-md py-1.5 rounded bg-error-container/40 hover:bg-error-container text-on-error-container font-code-compact text-code-compact transition-colors font-medium border border-error/20"
          type="button"
        >
          <span className={`material-symbols-outlined text-[16px] text-error ${pruneStatus === "running" ? "animate-spin" : ""}`}>
            {pruneStatus === "done" ? "check" : "delete_sweep"}
          </span>
          <span>{pruneStatus === "running" ? "Pruning..." : pruneStatus === "done" ? "Freed 42.1 MB" : "Emergency Prune"}</span>
        </button>
      </div>
    </div>
  );
}
