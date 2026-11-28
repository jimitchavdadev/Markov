import type { PathSequenceRow } from "./types";

interface ConversionPathsCardProps {
  paths: PathSequenceRow[];
}

export function ConversionPathsCard({ paths }: ConversionPathsCardProps) {
  return (
    <div className="bg-surface-container-low rounded-xl border border-surface-container p-space-md md:p-space-lg flex flex-col gap-space-sm shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
        <div>
          <h3 className="font-headline-sm text-headline-sm font-semibold text-on-surface flex items-center gap-space-xs">
            <span className="material-symbols-outlined text-primary text-[20px]">route</span>
            Top Conversion Paths (Markovian Multi-Touch)
          </h3>
          <p className="font-body-muted text-body-muted text-on-surface-variant text-xs mt-0.5">
            End-to-end customer journey touchpoints with early, middle, and late credit shares.
          </p>
        </div>
        <div className="flex items-center gap-space-sm text-xs font-code-compact text-code-compact text-on-surface-variant">
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-400"></span>Early (25%)</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>Mid (50%)</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-primary"></span>Late (25%)</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left font-code-compact text-code-compact text-xs border-collapse">
          <thead>
            <tr className="border-b border-surface-container text-on-surface-variant font-label-caps uppercase">
              <th className="py-2.5 px-3">Touchpoint Sequence</th>
              <th className="py-2.5 px-3 text-center">Touchpoints</th>
              <th className="py-2.5 px-3 text-right">Avg Days</th>
              <th className="py-2.5 px-3 text-right">Conversions</th>
              <th className="py-2.5 px-3 text-right">Revenue</th>
              <th className="py-2.5 px-3">Credit Attribution Distribution</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-container/60 font-mono">
            {paths.map((p, idx) => (
              <tr key={idx} className="hover:bg-surface-container/60 transition-colors">
                <td className="py-3 px-3">
                  <div className="flex items-center flex-wrap gap-1.5 font-sans">
                    {p.path.map((step, sIdx) => (
                      <span key={sIdx} className="inline-flex items-center gap-1">
                        <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface text-[11px] font-medium border border-surface-container-high">
                          {step}
                        </span>
                        {sIdx < p.path.length - 1 && (
                          <span className="material-symbols-outlined text-on-surface-variant/50 text-xs">arrow_forward</span>
                        )}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="py-3 px-3 text-center text-on-surface-variant">{p.touchpointCount}</td>
                <td className="py-3 px-3 text-right text-on-surface-variant">{p.avgDaysToConvert.toFixed(1)}d</td>
                <td className="py-3 px-3 text-right font-medium text-on-surface">{p.conversions.toLocaleString()}</td>
                <td className="py-3 px-3 text-right font-semibold text-primary">
                  ${p.revenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </td>
                <td className="py-3 px-3 min-w-[180px]">
                  <div className="w-full bg-surface-container-high h-2.5 rounded-full overflow-hidden flex">
                    <div style={{ width: `${p.earlyShare}%` }} className="bg-blue-400 h-full" title={`Early: ${p.earlyShare}%`} />
                    <div style={{ width: `${p.midShare}%` }} className="bg-amber-400 h-full" title={`Mid: ${p.midShare}%`} />
                    <div style={{ width: `${p.lateShare}%` }} className="bg-primary h-full" title={`Late: ${p.lateShare}%`} />
                  </div>
                  <div className="flex justify-between text-[10px] text-on-surface-variant/70 mt-1">
                    <span>{p.earlyShare}%</span>
                    <span>{p.midShare}%</span>
                    <span>{p.lateShare}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
