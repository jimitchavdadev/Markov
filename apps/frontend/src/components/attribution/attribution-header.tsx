"use client";

interface AttributionHeaderProps {
  activeTab: "comparison" | "paths";
  onTabChange: (tab: "comparison" | "paths") => void;
}

export function AttributionHeader({
  activeTab,
  onTabChange,
}: AttributionHeaderProps) {
  return (
    <div className="flex flex-col gap-space-md mb-space-md bg-surface-container-low p-space-md md:p-space-lg rounded-xl shadow-sm border border-surface-container">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-space-sm">
        <div>
          <div className="flex items-center gap-space-xs mb-1">
            <span className="font-label-caps text-label-caps text-primary uppercase tracking-wider">
              Advertising &amp; Attribution
            </span>
            <span className="px-1.5 py-0.5 rounded bg-primary/10 text-primary font-code-compact text-code-compact border border-primary/20">
              Markov Chain + Shapley DDA
            </span>
            <span className="px-1.5 py-0.5 rounded bg-surface-container-high text-tertiary font-code-compact text-code-compact border border-surface-container">
              Cross-Channel
            </span>
          </div>
          <h1 className="font-headline-md text-headline-md text-on-surface font-semibold tracking-tight">
            Multi-Touch Attribution &amp; Conversion Paths
          </h1>
          <p className="font-body-muted text-body-muted text-on-surface-variant text-xs mt-0.5 leading-relaxed">
            Evaluate true channel incrementality by contrasting algorithmic Data-Driven Attribution against Last-Click models across multi-touch customer journeys.
          </p>
        </div>

        <div className="flex items-center gap-space-xs shrink-0">
          <div className="flex items-center bg-surface-container p-1 rounded-lg border border-surface-container font-code-compact text-code-compact text-xs">
            <span className="text-on-surface-variant px-2">Primary Model:</span>
            <span className="text-primary font-semibold">Data-Driven (DDA)</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-space-xs pt-space-xs border-t border-surface-container/60">
        <button
          type="button"
          onClick={() => onTabChange("comparison")}
          className={`flex items-center gap-1.5 px-space-sm py-1.5 rounded-lg font-code-compact text-code-compact text-xs transition-all border ${
            activeTab === "comparison"
              ? "bg-secondary-container text-on-secondary-container border-secondary/40 font-semibold shadow-sm"
              : "bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface border-surface-container"
          }`}
        >
          <span className="material-symbols-outlined text-[15px]">compare_arrows</span>
          <span>Attribution Model Comparison</span>
        </button>

        <button
          type="button"
          onClick={() => onTabChange("paths")}
          className={`flex items-center gap-1.5 px-space-sm py-1.5 rounded-lg font-code-compact text-code-compact text-xs transition-all border ${
            activeTab === "paths"
              ? "bg-secondary-container text-on-secondary-container border-secondary/40 font-semibold shadow-sm"
              : "bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface border-surface-container"
          }`}
        >
          <span className="material-symbols-outlined text-[15px]">route</span>
          <span>Conversion Paths (Early/Mid/Late)</span>
        </button>
      </div>
    </div>
  );
}
