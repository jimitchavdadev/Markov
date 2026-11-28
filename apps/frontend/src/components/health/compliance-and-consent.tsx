import { ComplianceCards } from "./compliance-cards";

export function ComplianceAndConsent() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md mb-space-lg">
      {/* 4 Compliance Metric Cards (7 Cols) */}
      <ComplianceCards />

      {/* Consent Scrubber & State Machine (5 Cols) */}
      <div className="lg:col-span-5 bg-surface-container-lowest rounded-xl p-space-md md:p-space-lg flex flex-col justify-between shadow-sm border border-surface-container">
        <div>
          <div className="flex items-center justify-between mb-space-sm">
            <div className="flex items-center gap-space-xs">
              <span className="material-symbols-outlined text-[18px] text-secondary">tune</span>
              <span className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                Client Consent Engine State
              </span>
            </div>
            <span className="font-code-compact text-code-compact text-primary flex items-center gap-1 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Scrubber Live
            </span>
          </div>

          <div className="space-y-space-sm mb-space-md">
            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="text-on-surface font-medium flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[15px] text-primary">insights</span>
                  analytics_storage
                </span>
                <span className="font-code-compact text-code-compact text-primary font-semibold">
                  94.2% (Accepted)
                </span>
              </div>
              <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: "94.2%" }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="text-on-surface font-medium flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[15px] text-tertiary">campaign</span>
                  ad_storage
                </span>
                <span className="font-code-compact text-code-compact text-tertiary font-semibold">
                  68.1% (Opt-in)
                </span>
              </div>
              <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-tertiary rounded-full transition-all duration-500" style={{ width: "68.1%" }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="text-on-surface font-medium flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[15px] text-secondary">tune</span>
                  ad_personalization
                </span>
                <span className="font-code-compact text-code-compact text-secondary font-semibold">
                  51.4% (Opt-in)
                </span>
              </div>
              <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-secondary rounded-full transition-all duration-500" style={{ width: "51.4%" }} />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-surface-container p-space-sm rounded-lg font-code-compact text-code-compact border border-surface-container/60">
          <div className="flex items-center justify-between text-outline mb-1.5">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase font-semibold">
              Automated Header Scrubber
            </span>
            <span className="text-primary font-semibold">Active Filter</span>
          </div>
          <div className="space-y-1 text-on-surface-variant text-xs">
            <div className="flex items-center justify-between">
              <span>X-Forwarded-For</span>
              <span className="text-primary font-mono">TRUNCATED_TO_NETBLOCK</span>
            </div>
            <div className="flex items-center justify-between">
              <span>User-Agent</span>
              <span className="text-tertiary font-mono">ENTROPY_REDUCED (OS+Major)</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Sec-CH-UA-Model</span>
              <span className="text-error line-through font-mono">STRIPPED_L1</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
