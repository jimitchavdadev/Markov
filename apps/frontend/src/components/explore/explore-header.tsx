"use client";

interface ExploreHeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function ExploreHeader({ activeTab, onTabChange }: ExploreHeaderProps) {
  const tabs = [
    { id: "funnel", label: "Funnel Exploration", icon: "filter_alt" },
    { id: "freeform", label: "Free-Form Canvas", icon: "table_chart" },
    { id: "path", label: "Path Exploration", icon: "account_tree" },
    { id: "overlap", label: "Segment Overlap", icon: "pie_chart" },
  ];

  return (
    <div className="flex flex-col gap-space-md mb-space-md bg-surface-container-low p-space-md md:p-space-lg rounded-xl shadow-sm border border-surface-container">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-space-sm">
        <div>
          <div className="flex items-center gap-space-xs mb-1">
            <span className="font-label-caps text-label-caps text-primary uppercase tracking-wider">
              Explorations Studio
            </span>
            <span className="px-1.5 py-0.5 rounded bg-primary/10 text-primary font-code-compact text-code-compact border border-primary/20">
              0% Sampling Bias
            </span>
            <span className="px-1.5 py-0.5 rounded bg-surface-container-high text-tertiary font-code-compact text-code-compact border border-surface-container">
              Unsampled ClickHouse OLAP
            </span>
          </div>
          <h1 className="font-headline-md text-headline-md text-on-surface font-semibold tracking-tight">
            Advanced Behavioral Explorations
          </h1>
          <p className="font-body-muted text-body-muted text-on-surface-variant text-xs mt-0.5 leading-relaxed">
            GA4 360-grade exploration canvas with zero sampling limits. Analyze conversion drop-offs, user paths, and segment intersections.
          </p>
        </div>

        <div className="flex items-center gap-space-xs shrink-0">
          <button
            type="button"
            className="flex items-center gap-1.5 px-space-md py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-code-compact text-code-compact transition-colors border border-surface-container text-xs"
          >
            <span className="material-symbols-outlined text-[15px] text-tertiary">download</span>
            <span>Export Raw Parquet</span>
          </button>
        </div>
      </div>

      {/* Exploration Technique Tabs */}
      <div className="flex flex-wrap items-center gap-space-xs pt-space-xs border-t border-surface-container/60">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={`flex items-center gap-1.5 px-space-sm py-1.5 rounded-lg font-code-compact text-code-compact text-xs transition-all border ${
              activeTab === tab.id
                ? "bg-secondary-container text-on-secondary-container border-secondary/40 font-semibold shadow-sm"
                : "bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface border-surface-container"
            }`}
          >
            <span className="material-symbols-outlined text-[15px]">{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
