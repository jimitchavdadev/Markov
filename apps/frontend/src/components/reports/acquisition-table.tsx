import { SAMPLE_CHANNELS } from "./sample-reports-data";

export function AcquisitionTable() {
  return (
    <div className="bg-surface-container-low rounded-xl p-space-md md:p-space-lg shadow-sm border border-surface-container flex flex-col gap-space-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-space-xs">
          <span className="material-symbols-outlined text-[20px] text-primary">trending_up</span>
          <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
            Traffic Acquisition by Default Channel Grouping
          </h2>
        </div>
        <span className="font-code-compact text-code-compact text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded font-medium text-xs">
          Session-Scoped (Last Non-Direct)
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left font-code-compact text-code-compact text-xs border-collapse">
          <thead>
            <tr className="border-b border-surface-container text-on-surface-variant font-label-caps uppercase">
              <th className="py-2.5 px-3">Default Channel Group</th>
              <th className="py-2.5 px-3 text-right">Users</th>
              <th className="py-2.5 px-3 text-right">Sessions</th>
              <th className="py-2.5 px-3 text-right">Engaged</th>
              <th className="py-2.5 px-3 text-right">Engagement Rate</th>
              <th className="py-2.5 px-3 text-right">Key Events</th>
              <th className="py-2.5 px-3 text-right">Revenue</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-container/60">
            {SAMPLE_CHANNELS.map((row) => (
              <tr key={row.channel} className="hover:bg-surface-container/60 transition-colors">
                <td className="py-2.5 px-3 flex items-center gap-2 text-on-surface font-medium">
                  <span className="material-symbols-outlined text-[16px] text-tertiary">{row.icon}</span>
                  <span>{row.channel}</span>
                </td>
                <td className="py-2.5 px-3 text-right text-on-surface font-mono">{row.users.toLocaleString()}</td>
                <td className="py-2.5 px-3 text-right text-on-surface font-mono">{row.sessions.toLocaleString()}</td>
                <td className="py-2.5 px-3 text-right text-on-surface-variant font-mono">{row.engagedSessions.toLocaleString()}</td>
                <td className="py-2.5 px-3 text-right text-primary font-medium">{row.engagementRate}%</td>
                <td className="py-2.5 px-3 text-right text-secondary font-mono font-medium">{row.conversions.toLocaleString()}</td>
                <td className="py-2.5 px-3 text-right text-primary font-semibold font-mono">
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
