import { SAMPLE_AUDIENCES } from "./sample-audiences-data";

export function AudienceListTable() {
  return (
    <div className="bg-surface-container-low rounded-xl p-space-md md:p-space-lg shadow-sm border border-surface-container flex flex-col gap-space-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-space-xs">
          <span className="material-symbols-outlined text-[20px] text-primary">groups</span>
          <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
            All Configured Audience Cohorts
          </h2>
        </div>
        <span className="font-code-compact text-code-compact text-on-surface-variant text-xs">
          Auto-synced with ad platforms every 15 minutes
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left font-code-compact text-code-compact text-xs border-collapse">
          <thead>
            <tr className="border-b border-surface-container text-on-surface-variant font-label-caps uppercase">
              <th className="py-2.5 px-3">Audience Name</th>
              <th className="py-2.5 px-3">Type</th>
              <th className="py-2.5 px-3 text-right">Users</th>
              <th className="py-2.5 px-3 text-right">30d Growth</th>
              <th className="py-2.5 px-3 text-center">Membership Window</th>
              <th className="py-2.5 px-3">Destinations</th>
              <th className="py-2.5 px-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-container/60">
            {SAMPLE_AUDIENCES.map((aud) => (
              <tr key={aud.id} className="hover:bg-surface-container/60 transition-colors">
                <td className="py-3 px-3">
                  <div className="font-medium text-on-surface font-sans">{aud.name}</div>
                  <div className="text-[11px] text-on-surface-variant font-sans mt-0.5">{aud.description}</div>
                </td>
                <td className="py-3 px-3">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                      aud.type === "predictive"
                        ? "bg-primary/10 text-primary border border-primary/20"
                        : aud.type === "custom"
                        ? "bg-secondary-container text-on-secondary-container"
                        : "bg-surface-container-high text-on-surface"
                    }`}
                  >
                    {aud.type}
                  </span>
                </td>
                <td className="py-3 px-3 text-right font-mono text-on-surface font-semibold">
                  {aud.usersCount.toLocaleString()}
                </td>
                <td
                  className={`py-3 px-3 text-right font-mono font-medium ${
                    aud.growthPct >= 0 ? "text-primary" : "text-error"
                  }`}
                >
                  {aud.growthPct >= 0 ? `+${aud.growthPct}%` : `${aud.growthPct}%`}
                </td>
                <td className="py-3 px-3 text-center text-on-surface-variant font-mono">
                  {aud.membershipDurationDays} days
                </td>
                <td className="py-3 px-3">
                  <div className="flex items-center gap-1 flex-wrap">
                    {aud.destinations.map((d, i) => (
                      <span
                        key={i}
                        className="px-1.5 py-0.5 bg-surface-container text-on-surface text-[10px] rounded border border-surface-container-high"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="py-3 px-3 text-center">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${
                      aud.status === "active"
                        ? "bg-primary/10 text-primary"
                        : "bg-amber-400/10 text-amber-400"
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                    {aud.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
