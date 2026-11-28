import { SAMPLE_ALERTS } from "./sample-looker-data";

export function SchedulesAlertsCard() {
  return (
    <div className="bg-surface-container-low rounded-xl p-space-md border border-surface-container shadow-sm flex flex-col gap-space-sm mb-space-md">
      <div className="flex items-center justify-between pb-2 border-b border-surface-container/60">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-[20px]">notifications_active</span>
          <div>
            <h3 className="font-headline-sm text-sm font-semibold text-on-surface">
              Automated Alert Rules &amp; Scheduled Delivery Hub
            </h3>
            <p className="text-[11px] text-on-surface-variant font-mono">
              Proactive threshold triggers and scheduled exports to Slack, Email, and S3
            </p>
          </div>
        </div>
        <button
          type="button"
          className="px-3 py-1 rounded-lg bg-primary hover:bg-primary/90 text-on-primary font-semibold text-xs transition-all flex items-center gap-1"
        >
          <span className="material-symbols-outlined text-[15px]">add</span>
          <span>New Alert</span>
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left font-mono text-xs border-collapse">
          <thead>
            <tr className="border-b border-surface-container text-on-surface-variant text-[10px] uppercase">
              <th className="py-2.5 px-3">Alert Title</th>
              <th className="py-2.5 px-3">Metric Monitored</th>
              <th className="py-2.5 px-3">Condition</th>
              <th className="py-2.5 px-3">Delivery Destination</th>
              <th className="py-2.5 px-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-container/60">
            {SAMPLE_ALERTS.map((a) => (
              <tr key={a.id} className="hover:bg-surface-container/40">
                <td className="py-3 px-3 font-semibold text-on-surface font-sans">{a.title}</td>
                <td className="py-3 px-3 text-primary">{a.metric}</td>
                <td className="py-3 px-3 text-amber-400 font-bold">{a.condition}</td>
                <td className="py-3 px-3 text-on-surface-variant">{a.destination}</td>
                <td className="py-3 px-3 text-center">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${
                      a.status === "active"
                        ? "bg-primary/10 text-primary"
                        : a.status === "triggered"
                        ? "bg-error/10 text-error"
                        : "bg-surface-container text-on-surface-variant"
                    }`}
                  >
                    {a.status}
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
