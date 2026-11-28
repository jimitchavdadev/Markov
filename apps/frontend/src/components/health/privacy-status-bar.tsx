"use client";

import { useState } from "react";

export function PrivacyStatusBar() {
  const [auditState, setAuditState] = useState<"idle" | "running" | "done">("idle");

  const triggerAudit = () => {
    if (auditState !== "idle") return;
    setAuditState("running");
    setTimeout(() => {
      setAuditState("done");
      setTimeout(() => setAuditState("idle"), 2400);
    }, 1100);
  };

  return (
    <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-space-sm py-space-sm mb-space-md bg-surface-container-lowest p-space-sm md:p-space-md rounded-xl shadow-sm border border-surface-container">
      {/* Breadcrumb Matrix */}
      <div className="flex items-center gap-space-xs font-code-compact text-code-compact flex-wrap">
        <span className="text-on-surface-variant">markov-prod-cluster</span>
        <span className="text-outline">/</span>
        <span className="text-tertiary">engine-privacy-allocator</span>
        <span className="text-outline">/</span>
        <span className="text-primary font-medium">zero-pii-v2.8</span>
        <span className="ml-space-sm px-space-xs py-0.5 rounded bg-primary/10 text-primary flex items-center gap-1 font-semibold border border-primary/20">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          ACTIVE ROTATION
        </span>
      </div>

      {/* Cluster Meta & Actions */}
      <div className="flex flex-wrap items-center gap-space-sm">
        <div className="flex items-center gap-space-xs px-space-sm py-1 rounded bg-surface-container-low border border-surface-container">
          <span className="material-symbols-outlined text-[15px] text-tertiary">lock</span>
          <span className="font-code-compact text-code-compact text-on-surface">Daily Blake3 Salt</span>
          <span className="font-code-compact text-code-compact text-secondary font-medium font-mono">
            #salt-20250512-blake3
          </span>
        </div>

        <div className="flex items-center gap-space-xs px-space-sm py-1 rounded bg-surface-container-low border border-surface-container">
          <span className="material-symbols-outlined text-[15px] text-primary">hard_drive</span>
          <span className="font-code-compact text-code-compact text-on-surface">Cap:</span>
          <span className="font-code-compact text-code-compact text-primary font-medium">
            418.6 MB / 1.0 GB
          </span>
        </div>

        <button
          onClick={triggerAudit}
          disabled={auditState === "running"}
          className="flex items-center gap-1.5 px-space-sm py-1 rounded bg-primary text-on-primary font-code-compact text-code-compact font-medium hover:opacity-90 transition-all shadow-sm disabled:opacity-75"
          type="button"
        >
          {auditState === "idle" && (
            <>
              <span className="material-symbols-outlined text-[15px]">verified_user</span>
              <span>Run PII Audit</span>
            </>
          )}
          {auditState === "running" && (
            <>
              <span className="material-symbols-outlined text-[15px] animate-spin">sync</span>
              <span>Verifying Zero-PII...</span>
            </>
          )}
          {auditState === "done" && (
            <>
              <span className="material-symbols-outlined text-[15px]">check_circle</span>
              <span>Audit Clean (0 PII)</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
