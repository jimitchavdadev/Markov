import { SAMPLE_MODEL_COMPARISON } from "./sample-attribution-data";

export function ModelComparisonTable() {
  return (
    <div className="bg-surface-container-low rounded-xl p-space-md md:p-space-lg shadow-sm border border-surface-container flex flex-col gap-space-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-space-xs">
          <span className="material-symbols-outlined text-[20px] text-primary">compare_arrows</span>
          <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
            Attribution Model Comparison: DDA vs. Last Non-Direct Click
          </h2>
        </div>
        <span className="font-code-compact text-code-compact text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded font-medium text-xs">
          Markov Algorithmic Shapley Weights
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left font-code-compact text-code-compact text-xs border-collapse">
          <thead>
            <tr className="border-b border-surface-container text-on-surface-variant font-label-caps uppercase">
              <th className="py-2.5 px-3">Default Channel Group</th>
              <th className="py-2.5 px-3 text-right">DDA Conversions</th>
              <th className="py-2.5 px-3 text-right">Last-Click Conversions</th>
              <th className="py-2.5 px-3 text-right">% Change</th>
              <th className="py-2.5 px-3 text-right">DDA Revenue</th>
              <th className="py-2.5 px-3 text-right">Last-Click Revenue</th>
              <th className="py-2.5 px-3 text-right">% Revenue Change</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-container/60">
            {SAMPLE_MODEL_COMPARISON.map((row) => (
              <tr key={row.channel} className="hover:bg-surface-container/60 transition-colors">
                <td className="py-2.5 px-3 font-medium text-on-surface">{row.channel}</td>
                <td className="py-2.5 px-3 text-right text-on-surface font-mono">{row.modelAConversions.toLocaleString()}</td>
                <td className="py-2.5 px-3 text-right text-on-surface-variant font-mono">{row.modelBConversions.toLocaleString()}</td>
                <td className={`py-2.5 px-3 text-right font-bold ${row.deltaConversions >= 0 ? "text-primary" : "text-error"}`}>
                  {row.deltaConversions >= 0 ? `+${row.deltaConversions}%` : `${row.deltaConversions}%`}
                </td>
                <td className="py-2.5 px-3 text-right text-primary font-mono font-semibold">
                  ${row.modelARevenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </td>
                <td className="py-2.5 px-3 text-right text-on-surface-variant font-mono">
                  ${row.modelBRevenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </td>
                <td className={`py-2.5 px-3 text-right font-bold ${row.deltaRevenue >= 0 ? "text-primary" : "text-error"}`}>
                  {row.deltaRevenue >= 0 ? `+${row.deltaRevenue}%` : `${row.deltaRevenue}%`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
