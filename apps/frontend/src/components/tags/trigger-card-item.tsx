import type { TriggerRuleItem } from "./types";

interface TriggerCardItemProps {
  rule: TriggerRuleItem;
}

export function TriggerCardItem({ rule }: TriggerCardItemProps) {
  return (
    <div className="bg-surface-container rounded-xl p-space-md md:p-space-lg shadow-sm hover:shadow-md transition-shadow relative overflow-hidden border border-surface-container">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm pb-space-md border-b border-surface-container/50">
        <div className="flex items-center gap-space-sm">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
            <span className="material-symbols-outlined text-[18px]">{rule.icon}</span>
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-space-xs sm:gap-space-sm">
              <span className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                {rule.name}
              </span>
              <span className="px-2 py-0.5 rounded bg-primary/15 text-primary font-code-compact text-code-compact font-medium flex items-center gap-1 border border-primary/20">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                {rule.status}
              </span>
            </div>
            <span className="font-code-compact text-code-compact text-on-surface-variant block mt-0.5">
              ID: {rule.id} • {rule.hashMode}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-space-sm self-end sm:self-center shrink-0">
          <span className="font-code-compact text-code-compact text-on-surface-variant bg-surface-container-high px-space-sm py-1 rounded border border-surface-container">
            {rule.firedCountText}
          </span>
        </div>
      </div>

      {/* Logic Evaluation Tree */}
      <div className="bg-surface-container-low p-space-md rounded-lg my-space-md flex flex-col gap-space-xs font-code-compact text-code-compact border border-surface-container">
        <div className="text-on-surface-variant font-label-caps text-label-caps uppercase tracking-wider mb-1">
          Trigger Logic Evaluation
        </div>
        {rule.conditions.map((cond, idx) => (
          <div key={idx} className="flex flex-col gap-1">
            {!cond.isFirst && (
              <div className="flex items-center gap-2 pl-4 py-0.5 text-secondary font-semibold">
                <span className="material-symbols-outlined text-[14px]">subdirectory_arrow_right</span>
                <span>AND</span>
              </div>
            )}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2 py-0.5 rounded bg-surface-container-high text-tertiary">
                {cond.field}
              </span>
              <span className="text-on-surface-variant">{cond.operator}</span>
              <code className="px-2 py-0.5 rounded bg-surface-container-lowest text-primary font-bold border border-surface-container">
                {cond.value}
              </code>
            </div>
          </div>
        ))}
      </div>

      {/* Synchronous Edge Targets */}
      <div className="flex flex-col gap-space-xs">
        <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider block">
          Synchronous Edge Targets (Real-Time Egress)
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
          {rule.targets.map((tgt, idx) => (
            <div
              key={idx}
              className="bg-surface-container-high p-space-sm rounded-lg flex items-center justify-between border border-surface-container"
            >
              <div className="flex items-center gap-space-sm truncate">
                <div className={`w-6 h-6 rounded bg-surface-container flex items-center justify-center ${tgt.color} shrink-0`}>
                  <span className="material-symbols-outlined text-[14px]">{tgt.icon}</span>
                </div>
                <div className="truncate">
                  <div className="font-body-emphasis text-body-emphasis text-on-surface truncate">
                    {tgt.name}
                  </div>
                  <div className="font-code-compact text-code-compact text-primary truncate">
                    {tgt.subtext}
                  </div>
                </div>
              </div>
              <span className="material-symbols-outlined text-primary text-[18px] shrink-0 pl-1">
                verified
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
