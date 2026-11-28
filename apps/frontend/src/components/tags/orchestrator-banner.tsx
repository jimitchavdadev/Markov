"use client";

interface OrchestratorBannerProps {
  onSimulateClick?: () => void;
}

export function OrchestratorBanner({ onSimulateClick }: OrchestratorBannerProps) {
  return (
    <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-space-md py-space-md mb-space-md bg-surface-container-low px-space-md md:px-space-lg rounded-xl shadow-sm border border-surface-container">
      <div className="flex items-center gap-space-md">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shadow-[0_0_12px_rgba(16,185,129,0.2)] shrink-0 border border-primary/20">
          <span className="material-symbols-outlined text-[24px]">terminal</span>
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-space-xs sm:gap-space-sm">
            <span className="font-headline-sm text-headline-sm text-on-surface font-semibold tracking-tight">
              Server-Side Tag Orchestrator
            </span>
            <span className="px-space-xs py-0.5 rounded bg-primary/15 text-primary font-code-compact text-code-compact font-semibold border border-primary/20">
              0 kB Client Bloat
            </span>
            <span className="px-space-xs py-0.5 rounded bg-surface-container-high text-tertiary font-code-compact text-code-compact border border-surface-container">
              V8 Edge Worker
            </span>
            <span className="hidden sm:inline px-space-xs py-0.5 rounded bg-surface-container text-on-surface-variant font-code-compact text-code-compact border border-surface-container">
              Node: us-east-edge-09
            </span>
          </div>
          <p className="font-body-muted text-body-muted text-on-surface-variant mt-0.5 leading-relaxed">
            All tags evaluate at edge servers in real-time. Zero third-party JavaScript injected into client browser DOM.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-space-sm flex-wrap self-end xl:self-auto shrink-0">
        <button
          onClick={onSimulateClick}
          className="px-space-md py-1.5 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-body-emphasis text-body-emphasis flex items-center gap-space-xs transition-colors shadow-sm border border-surface-container"
          type="button"
        >
          <span className="material-symbols-outlined text-[16px] text-tertiary">science</span>
          <span>Simulate Payload</span>
        </button>
        <button
          onClick={() => alert("Creating a new server-side declarative edge trigger...")}
          className="px-space-md py-1.5 rounded-lg bg-primary text-on-primary font-body-emphasis text-body-emphasis flex items-center gap-space-xs hover:opacity-90 transition-all shadow-sm"
          type="button"
        >
          <span className="material-symbols-outlined text-[16px]">add_circle</span>
          <span>New Edge Trigger</span>
        </button>
      </div>
    </div>
  );
}
