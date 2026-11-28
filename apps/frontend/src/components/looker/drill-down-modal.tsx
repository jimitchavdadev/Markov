import type { DrillRecord } from "./types";

interface DrillDownModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  records: DrillRecord[];
}

export function DrillDownModal({
  isOpen,
  onClose,
  title,
  records,
}: DrillDownModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-surface-container-low border border-surface-container rounded-xl w-full max-w-3xl shadow-xl flex flex-col max-h-[80vh] overflow-hidden">
        <div className="p-4 border-b border-surface-container flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[20px]">manage_search</span>
            <div>
              <h3 className="font-headline-sm text-sm font-semibold text-on-surface">
                Looker Drill-Down: {title}
              </h3>
              <p className="text-[11px] text-on-surface-variant font-mono">
                Granular event records behind aggregated LookML measure
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded text-on-surface-variant hover:text-on-surface"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="p-4 overflow-y-auto">
          <table className="w-full text-left font-mono text-xs border-collapse">
            <thead>
              <tr className="border-b border-surface-container text-on-surface-variant text-[10px] uppercase">
                <th className="py-2 px-3">Event ID</th>
                <th className="py-2 px-3">Timestamp</th>
                <th className="py-2 px-3">Channel</th>
                <th className="py-2 px-3">Event Type</th>
                <th className="py-2 px-3 text-right">Value (USD)</th>
                <th className="py-2 px-3">Anonymized Hash</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container/60">
              {records.map((r) => (
                <tr key={r.id} className="hover:bg-surface-container/40">
                  <td className="py-2 px-3 text-primary font-semibold">{r.id}</td>
                  <td className="py-2 px-3 text-on-surface-variant">{r.timestamp}</td>
                  <td className="py-2 px-3 text-on-surface">{r.channel}</td>
                  <td className="py-2 px-3">
                    <span className="px-1.5 py-0.5 rounded bg-primary/10 text-primary text-[10px] uppercase">
                      {r.event}
                    </span>
                  </td>
                  <td className="py-2 px-3 text-right font-semibold text-on-surface">
                    ${r.value.toFixed(2)}
                  </td>
                  <td className="py-2 px-3 text-on-surface-variant/70 text-[10px] font-mono">
                    {r.ipHash}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-3 border-t border-surface-container bg-surface-container/40 flex justify-between items-center text-xs text-on-surface-variant font-mono">
          <span>Showing 5 of 11,420 un-sampled records</span>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1 rounded bg-surface-container hover:bg-surface-container-high text-on-surface font-semibold"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
