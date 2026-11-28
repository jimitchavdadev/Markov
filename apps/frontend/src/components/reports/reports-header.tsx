"use client";

interface ReportsHeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function ReportsHeader({ activeTab, onTabChange }: ReportsHeaderProps) {
  const tabs = [
    { id: "acquisition", label: "Acquisition", icon: "trending_up" },
    { id: "engagement", label: "Engagement", icon: "touch_app" },
    { id: "monetization", label: "Monetization", icon: "shopping_cart" },
    { id: "retention", label: "Retention", icon: "repeat" },
    { id: "tech", label: "Tech & Geo", icon: "devices" },
  ];

  return (
    <div className="flex flex-col gap-space-md mb-space-md bg-surface-container-low p-space-md md:p-space-lg rounded-xl shadow-sm border border-surface-container">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-space-sm">
        <div>
          <div className="flex items-center gap-space-xs mb-1">
            <span className="font-label-caps text-label-caps text-primary uppercase tracking-wider">
              GA4 Enterprise Lifecycle
            </span>
            <span className="px-1.5 py-0.5 rounded bg-primary/10 text-primary font-code-compact text-code-compact border border-primary/20">
              100% Unsampled
            </span>
            <span className="px-1.5 py-0.5 rounded bg-surface-container-high text-tertiary font-code-compact text-code-compact border border-surface-container">
              360 Enterprise Tier
            </span>
          </div>
          <h1 className="font-headline-md text-headline-md text-on-surface font-semibold tracking-tight">
            Lifecycle &amp; Acquisition Reports
          </h1>
          <p className="font-body-muted text-body-muted text-on-surface-variant text-xs mt-0.5 leading-relaxed">
            Standard and 360-grade reports tracking user acquisition, engagement, conversions, ecommerce revenue, and cohort retention.
          </p>
        </div>

        {/* Realtime Active & Date Range */}
        <div className="flex flex-wrap items-center gap-space-sm shrink-0">
          <div className="flex items-center gap-space-xs px-space-sm py-1 rounded-lg bg-surface-container border border-surface-container">
            <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
            <span className="font-code-compact text-code-compact text-on-surface">Realtime:</span>
            <span className="font-code-compact text-code-compact text-primary font-bold">1,420 Active Users</span>
          </div>

          <div className="flex items-center gap-space-xs px-space-sm py-1 rounded-lg bg-surface-container border border-surface-container font-code-compact text-code-compact text-on-surface">
            <span className="material-symbols-outlined text-[15px] text-tertiary">calendar_today</span>
            <span>Last 28 Days (vs. Prior Period)</span>
          </div>
        </div>
      </div>

      {/* Lifecycle Navigation Tabs */}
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
