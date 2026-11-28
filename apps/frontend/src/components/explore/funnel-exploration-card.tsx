import { SAMPLE_FUNNEL_STEPS } from "./sample-explore-data";

export function FunnelExplorationCard() {
  return (
    <div className="bg-surface-container-low rounded-xl p-space-md md:p-space-lg shadow-sm border border-surface-container flex flex-col gap-space-md">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-space-xs">
          <span className="material-symbols-outlined text-[20px] text-primary">filter_alt</span>
          <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
            Closed Conversion Funnel: Product to Purchase
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-code-compact text-code-compact text-on-surface-variant text-xs">Overall Conversion:</span>
          <span className="font-code-compact text-code-compact text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded font-bold text-xs">
            11.6% (11,420 / 98,400)
          </span>
        </div>
      </div>

      {/* Visual Funnel Steps Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-sm">
        {SAMPLE_FUNNEL_STEPS.map((s) => (
          <div
            key={s.step}
            className="bg-surface-container rounded-lg p-space-md flex flex-col justify-between border border-surface-container/60 relative overflow-hidden"
          >
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="font-label-caps text-label-caps text-on-surface-variant uppercase font-semibold">
                  Step 0{s.step}
                </span>
                <span className="font-code-compact text-code-compact text-primary font-bold">
                  {s.completionRate}%
                </span>
              </div>
              <div className="font-headline-sm text-headline-sm text-on-surface font-semibold mb-0.5 truncate">
                {s.name}
              </div>
              <div className="font-code-compact text-code-compact text-on-surface-variant text-[11px] font-mono mb-space-sm">
                event: {s.event}
              </div>
            </div>

            <div className="space-y-space-xs">
              <div className="w-full bg-surface-container-low h-2 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-full rounded-full transition-all duration-700"
                  style={{ width: `${(s.users / SAMPLE_FUNNEL_STEPS[0].users) * 100}%` }}
                />
              </div>

              <div className="flex justify-between font-code-compact text-code-compact text-xs pt-1 border-t border-surface-container/40">
                <span className="text-on-surface font-semibold font-mono">{s.users.toLocaleString()} users</span>
                {s.dropoff > 0 ? (
                  <span className="text-error font-medium">-{s.dropoff.toLocaleString()} drop</span>
                ) : (
                  <span className="text-tertiary">Entry Point</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
