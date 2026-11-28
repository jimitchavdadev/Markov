import { SAMPLE_SEGMENT_OVERLAP } from "./sample-explore-data";

export function SegmentOverlapCard() {
  return (
    <div className="bg-surface-container-low rounded-xl p-space-md md:p-space-lg shadow-sm border border-surface-container flex flex-col gap-space-md">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-space-xs">
          <span className="material-symbols-outlined text-[20px] text-secondary">pie_chart</span>
          <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
            Segment Overlap (3-Way Intersection)
          </h2>
        </div>
        <span className="font-code-compact text-code-compact text-secondary bg-secondary/10 border border-secondary/20 px-2 py-0.5 rounded font-medium text-xs">
          Venn Modeling Canvas
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md items-center">
        {/* Venn Visualizer Simulation */}
        <div className="bg-surface-container rounded-lg p-space-md flex flex-col items-center justify-center relative min-h-[220px] border border-surface-container/60">
          <div className="relative w-48 h-48 flex items-center justify-center">
            <div className="absolute -top-1 -left-2 w-28 h-28 rounded-full bg-primary/25 border-2 border-primary/40 flex items-center justify-center text-primary font-bold text-xs">
              Mobile (A)
            </div>
            <div className="absolute -top-1 -right-2 w-28 h-28 rounded-full bg-secondary/25 border-2 border-secondary/40 flex items-center justify-center text-secondary font-bold text-xs">
              Buyers (B)
            </div>
            <div className="absolute -bottom-2 w-28 h-28 rounded-full bg-tertiary/25 border-2 border-tertiary/40 flex items-center justify-center text-tertiary font-bold text-xs">
              High LTV (C)
            </div>
            <div className="absolute z-10 font-mono text-[11px] font-bold text-white bg-black/60 px-1.5 py-0.5 rounded">
              A∩B∩C
            </div>
          </div>
        </div>

        {/* Intersection Breakdown Metrics */}
        <div className="space-y-space-xs font-code-compact text-code-compact text-xs">
          <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider block mb-1">
            Intersection Populations &amp; Targeting Export
          </span>
          {SAMPLE_SEGMENT_OVERLAP.map((item) => (
            <div
              key={item.name}
              className="p-space-sm bg-surface-container rounded-lg flex items-center justify-between border border-surface-container/60"
            >
              <span className="text-on-surface font-medium truncate">{item.name}</span>
              <div className="flex items-center gap-space-sm shrink-0">
                <span className="text-on-surface font-mono">{item.count.toLocaleString()}</span>
                <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${item.color}`}>
                  {item.percentage}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
