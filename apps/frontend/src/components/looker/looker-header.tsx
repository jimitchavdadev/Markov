"use client";

interface LookerHeaderProps {
  activeTab: "dashboard" | "lookml" | "alerts";
  onTabChange: (tab: "dashboard" | "lookml" | "alerts") => void;
  activeFilterCount: number;
  onClearFilters: () => void;
}

export function LookerHeader({
  activeTab,
  onTabChange,
  activeFilterCount,
  onClearFilters,
}: LookerHeaderProps) {
  return (
    <div className="flex flex-col gap-space-md mb-space-md bg-surface-container-low p-space-md md:p-space-lg rounded-xl shadow-sm border border-surface-container">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-space-sm">
        <div>
          <div className="flex items-center gap-space-xs mb-1">
            <span className="font-label-caps text-label-caps text-primary uppercase tracking-wider">
              Looker Semantic BI &amp; Analytics Studio
            </span>
            <span className="px-1.5 py-0.5 rounded bg-primary/10 text-primary font-code-compact text-code-compact border border-primary/20">
              LookML Governed
            </span>
            <span className="px-1.5 py-0.5 rounded bg-surface-container-high text-tertiary font-code-compact text-code-compact border border-surface-container">
              Cross-Filtering Active
            </span>
            <span className="px-1.5 py-0.5 rounded bg-secondary-container text-on-secondary-container font-code-compact text-code-compact">
              Groq AI Engine Enabled
            </span>
          </div>
          <h1 className="font-headline-md text-headline-md text-on-surface font-semibold tracking-tight">
            Enterprise Looker Dashboard &amp; LookML Modeler
          </h1>
          <p className="font-body-muted text-body-muted text-on-surface-variant text-xs mt-0.5 leading-relaxed">
            Centralized LookML semantic layer, interactive dashboard tiles with cross-filtering, granular event drill-downs, and natural-language AI report generation.
          </p>
        </div>

        <div className="flex items-center gap-space-xs shrink-0 flex-wrap">
          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={onClearFilters}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-error/10 text-error border border-error/20 text-xs font-semibold hover:bg-error/20 transition-all"
            >
              <span className="material-symbols-outlined text-[15px]">filter_alt_off</span>
              <span>Clear Cross-Filters ({activeFilterCount})</span>
            </button>
          )}

          <div className="flex items-center bg-surface-container p-1 rounded-lg border border-surface-container font-code-compact text-code-compact text-xs">
            <span className="text-on-surface-variant px-2">Storage Engine:</span>
            <span className="text-primary font-semibold">ClickHouse OLAP</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-space-xs pt-space-xs border-t border-surface-container/60">
        <button
          type="button"
          onClick={() => onTabChange("dashboard")}
          className={`flex items-center gap-1.5 px-space-sm py-1.5 rounded-lg font-code-compact text-code-compact text-xs transition-all border ${
            activeTab === "dashboard"
              ? "bg-secondary-container text-on-secondary-container border-secondary/40 font-semibold shadow-sm"
              : "bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface border-surface-container"
          }`}
        >
          <span className="material-symbols-outlined text-[15px]">dashboard</span>
          <span>Interactive Dashboard &amp; AI Query</span>
        </button>

        <button
          type="button"
          onClick={() => onTabChange("lookml")}
          className={`flex items-center gap-1.5 px-space-sm py-1.5 rounded-lg font-code-compact text-code-compact text-xs transition-all border ${
            activeTab === "lookml"
              ? "bg-secondary-container text-on-secondary-container border-secondary/40 font-semibold shadow-sm"
              : "bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface border-surface-container"
          }`}
        >
          <span className="material-symbols-outlined text-[15px]">code_blocks</span>
          <span>LookML Semantic Modeler</span>
        </button>

        <button
          type="button"
          onClick={() => onTabChange("alerts")}
          className={`flex items-center gap-1.5 px-space-sm py-1.5 rounded-lg font-code-compact text-code-compact text-xs transition-all border ${
            activeTab === "alerts"
              ? "bg-secondary-container text-on-secondary-container border-secondary/40 font-semibold shadow-sm"
              : "bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface border-surface-container"
          }`}
        >
          <span className="material-symbols-outlined text-[15px]">notifications_active</span>
          <span>Schedules &amp; Threshold Alerts</span>
        </button>
      </div>
    </div>
  );
}
