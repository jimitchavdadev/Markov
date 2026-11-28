import { SAMPLE_COHORTS } from "./sample-reports-data";

export function RetentionCohortGrid() {
  const getCellBg = (rate: number) => {
    if (rate >= 35) return "bg-primary/30 text-primary font-bold";
    if (rate >= 20) return "bg-primary/20 text-primary font-semibold";
    if (rate >= 15) return "bg-primary/10 text-on-surface font-medium";
    return "bg-surface-container text-on-surface-variant";
  };

  return (
    <div className="bg-surface-container-low rounded-xl p-space-md md:p-space-lg shadow-sm border border-surface-container flex flex-col gap-space-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-space-xs">
          <span className="material-symbols-outlined text-[20px] text-primary">repeat</span>
          <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
            User Retention Cohorts
          </h2>
        </div>
        <span className="font-code-compact text-code-compact text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded font-medium text-xs">
          30-Day Cohort Retention Matrix
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-center font-code-compact text-code-compact text-xs border-collapse">
          <thead>
            <tr className="border-b border-surface-container text-on-surface-variant font-label-caps uppercase">
              <th className="py-2.5 px-3 text-left">Cohort Window</th>
              <th className="py-2.5 px-3 text-right">Acquired Users</th>
              <th className="py-2.5 px-3">Day 0</th>
              <th className="py-2.5 px-3">Day 1</th>
              <th className="py-2.5 px-3">Day 7</th>
              <th className="py-2.5 px-3">Day 14</th>
              <th className="py-2.5 px-3">Day 30</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-container/60">
            {SAMPLE_COHORTS.map((c) => (
              <tr key={c.cohortDate} className="hover:bg-surface-container/60 transition-colors">
                <td className="py-2.5 px-3 text-left font-medium text-on-surface">{c.cohortDate}</td>
                <td className="py-2.5 px-3 text-right font-mono text-on-surface">{c.users.toLocaleString()}</td>
                <td className="py-2 px-3"><span className="px-2 py-1 rounded bg-primary/30 text-primary font-bold">100%</span></td>
                <td className="py-2 px-3"><span className={`px-2 py-1 rounded ${getCellBg(c.day1)}`}>{c.day1}%</span></td>
                <td className="py-2 px-3"><span className={`px-2 py-1 rounded ${getCellBg(c.day7)}`}>{c.day7}%</span></td>
                <td className="py-2 px-3"><span className={`px-2 py-1 rounded ${getCellBg(c.day14)}`}>{c.day14}%</span></td>
                <td className="py-2 px-3"><span className={`px-2 py-1 rounded ${getCellBg(c.day30)}`}>{c.day30}%</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
