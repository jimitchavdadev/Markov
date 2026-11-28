"use client";

interface AudiencesHeaderProps {
  activeTab: "audiences" | "predictive";
  onTabChange: (tab: "audiences" | "predictive") => void;
  audienceCount: number;
}

export function AudiencesHeader({
  activeTab,
  onTabChange,
  audienceCount,
}: AudiencesHeaderProps) {
  return (
    <div className="flex flex-col gap-space-md mb-space-md bg-surface-container-low p-space-md md:p-space-lg rounded-xl shadow-sm border border-surface-container">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-space-sm">
        <div>
          <div className="flex items-center gap-space-xs mb-1">
            <span className="font-label-caps text-label-caps text-primary uppercase tracking-wider">
              Audience Studio &amp; ML Segments
            </span>
            <span className="px-1.5 py-0.5 rounded bg-primary/10 text-primary font-code-compact text-code-compact border border-primary/20">
              Uncapped Property Limit (vs GA4 100/400)
            </span>
            <span className="px-1.5 py-0.5 rounded bg-surface-container-high text-tertiary font-code-compact text-code-compact border border-surface-container">
              Real-Time Edge Evaluation
            </span>
          </div>
          <h1 className="font-headline-md text-headline-md text-on-surface font-semibold tracking-tight">
            Targeting Audiences &amp; Predictive Machine Learning
          </h1>
          <p className="font-body-muted text-body-muted text-on-surface-variant text-xs mt-0.5 leading-relaxed">
            Construct behavioral cohorts, trigger ad-destination syncs (Google Ads, Meta CAPI, BigQuery), and predict churn and purchase propensities with Markov models.
          </p>
        </div>

        <div className="flex items-center gap-space-xs shrink-0">
          <div className="flex items-center bg-surface-container p-1 rounded-lg border border-surface-container font-code-compact text-code-compact text-xs">
            <span className="text-on-surface-variant px-2">Active Cohorts:</span>
            <span className="text-primary font-semibold">{audienceCount} Configured</span>
          </div>
          <button
            type="button"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary hover:bg-primary/90 text-on-primary font-semibold text-xs shadow-sm transition-all"
          >
            <span className="material-symbols-outlined text-[16px]">add_circle</span>
            <span>New Audience</span>
          </button>
        </div>
      </div>

      <div className="flex items-center gap-space-xs pt-space-xs border-t border-surface-container/60">
        <button
          type="button"
          onClick={() => onTabChange("audiences")}
          className={`flex items-center gap-1.5 px-space-sm py-1.5 rounded-lg font-code-compact text-code-compact text-xs transition-all border ${
            activeTab === "audiences"
              ? "bg-secondary-container text-on-secondary-container border-secondary/40 font-semibold shadow-sm"
              : "bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface border-surface-container"
          }`}
        >
          <span className="material-symbols-outlined text-[15px]">group</span>
          <span>All Audiences &amp; Destinations</span>
        </button>

        <button
          type="button"
          onClick={() => onTabChange("predictive")}
          className={`flex items-center gap-1.5 px-space-sm py-1.5 rounded-lg font-code-compact text-code-compact text-xs transition-all border ${
            activeTab === "predictive"
              ? "bg-secondary-container text-on-secondary-container border-secondary/40 font-semibold shadow-sm"
              : "bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface border-surface-container"
          }`}
        >
          <span className="material-symbols-outlined text-[15px]">auto_awesome</span>
          <span>Predictive ML Models (7-Day Churn &amp; Purchase)</span>
        </button>
      </div>
    </div>
  );
}
