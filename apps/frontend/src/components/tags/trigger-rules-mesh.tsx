import { SAMPLE_TRIGGER_RULES } from "./sample-rules";
import { TriggerCardItem } from "./trigger-card-item";

export function TriggerRulesMesh() {
  return (
    <div className="xl:col-span-7 flex flex-col gap-space-md">
      {/* Section Header */}
      <div className="flex items-center justify-between bg-surface-container-low px-space-md py-space-sm rounded-lg shadow-sm border border-surface-container">
        <div className="flex items-center gap-space-sm">
          <span className="material-symbols-outlined text-primary text-[20px]">account_tree</span>
          <h2 className="font-headline-md text-headline-md text-on-surface font-semibold">
            Active Trigger Rule Mesh
          </h2>
          <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant font-code-compact text-code-compact border border-surface-container">
            3 Declarative Sets
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-space-xs text-on-surface-variant font-code-compact text-code-compact">
          <span className="material-symbols-outlined text-[14px] text-primary">lock</span>
          <span>Zero-Client Storage Active</span>
        </div>
      </div>

      {/* Rules 1 & 2 */}
      {SAMPLE_TRIGGER_RULES.map((rule) => (
        <TriggerCardItem key={rule.id} rule={rule} />
      ))}

      {/* Trigger Card 3: Auto Zero-Code Click & Outbound Tracker */}
      <div className="bg-surface-container rounded-xl p-space-md md:p-space-lg shadow-sm hover:shadow-md transition-shadow relative overflow-hidden border border-surface-container">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm pb-space-md border-b border-surface-container/50">
          <div className="flex items-center gap-space-sm">
            <div className="w-8 h-8 rounded-lg bg-tertiary/15 flex items-center justify-center text-tertiary shrink-0">
              <span className="material-symbols-outlined text-[18px]">touch_app</span>
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-space-xs sm:gap-space-sm">
                <span className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                  Auto Zero-Code Click &amp; Outbound Tracker
                </span>
                <span className="px-2 py-0.5 rounded bg-primary/15 text-primary font-code-compact text-code-compact font-medium flex items-center gap-1 border border-primary/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  Active
                </span>
              </div>
              <span className="font-code-compact text-code-compact text-on-surface-variant block mt-0.5">
                Automated Beacon Receiver • No DOM Script Injection
              </span>
            </div>
          </div>
          <div className="flex items-center gap-space-sm self-end sm:self-center shrink-0">
            <span className="font-code-compact text-code-compact text-on-surface-variant bg-surface-container-high px-space-sm py-1 rounded border border-surface-container">
              18,924 clicks captured today
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm font-code-compact text-code-compact pt-space-md">
          <div className="bg-surface-container-low p-space-sm rounded-lg border border-surface-container">
            <span className="text-on-surface-variant font-label-caps text-label-caps block mb-1">
              Outbound Links Selector
            </span>
            <div className="text-tertiary font-medium font-mono text-xs truncate">
              a[href^=&quot;http&quot;]:not([href*=&quot;markov.io&quot;])
            </div>
            <span className="text-on-surface-variant text-[11px] mt-1 block">
              Routes to BigQuery raw egress queue
            </span>
          </div>
          <div className="bg-surface-container-low p-space-sm rounded-lg border border-surface-container">
            <span className="text-on-surface-variant font-label-caps text-label-caps block mb-1">
              Conversion CTAs
            </span>
            <div className="text-primary font-medium font-mono text-xs truncate">
              button[data-track-cta], a[data-track-cta]
            </div>
            <span className="text-on-surface-variant text-[11px] mt-1 block">
              Routes to Amplitude &amp; Segment streams
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
