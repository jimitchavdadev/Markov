import { SAMPLE_FREEFORM } from "./sample-explore-data";

export function FreeformExplorationCard() {
  return (
    <div className="bg-surface-container-low rounded-xl p-space-md md:p-space-lg shadow-sm border border-surface-container flex flex-col gap-space-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-space-xs">
          <span className="material-symbols-outlined text-[20px] text-tertiary">table_chart</span>
          <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
            Free-Form Pivot Canvas (Custom Dimensions &amp; Metrics)
          </h2>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface font-code-compact text-code-compact text-xs border border-surface-container">
            Rows: Source / Medium
          </span>
          <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface font-code-compact text-code-compact text-xs border border-surface-container">
            Filter: none
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left font-code-compact text-code-compact text-xs border-collapse">
          <thead>
            <tr className="border-b border-surface-container text-on-surface-variant font-label-caps uppercase">
              <th className="py-2.5 px-3">Session Source / Medium</th>
              <th className="py-2.5 px-3 text-right">Active Users</th>
              <th className="py-2.5 px-3 text-right">Sessions</th>
              <th className="py-2.5 px-3 text-right">Engagement Rate</th>
              <th className="py-2.5 px-3 text-right">Conversions</th>
              <th className="py-2.5 px-3 text-right">Total Revenue</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-container/60">
            {SAMPLE_FREEFORM.map((row) => (
              <tr key={row.dimension} className="hover:bg-surface-container/60 transition-colors">
                <td className="py-2.5 px-3 text-on-surface font-medium font-mono">{row.dimension}</td>
                <td className="py-2.5 px-3 text-right text-on-surface font-mono">{row.activeUsers.toLocaleString()}</td>
                <td className="py-2.5 px-3 text-right text-on-surface font-mono">{row.sessions.toLocaleString()}</td>
                <td className="py-2.5 px-3 text-right text-primary font-medium">{row.engagementRate}%</td>
                <td className="py-2.5 px-3 text-right text-secondary font-mono font-medium">{row.conversions.toLocaleString()}</td>
                <td className="py-2.5 px-3 text-right text-primary font-mono font-semibold">
                  ${row.revenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
