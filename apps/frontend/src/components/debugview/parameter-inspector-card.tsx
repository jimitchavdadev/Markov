import type { DebugEvent } from "./types";

interface ParameterInspectorCardProps {
  event?: DebugEvent;
}

export function ParameterInspectorCard({ event }: ParameterInspectorCardProps) {
  if (!event) {
    return (
      <div className="bg-surface-container-low rounded-xl p-space-md border border-surface-container shadow-sm flex items-center justify-center text-on-surface-variant text-xs h-full min-h-[300px]">
        Select an event from the stream to inspect parameters.
      </div>
    );
  }

  return (
    <div className="bg-surface-container-low rounded-xl p-space-md border border-surface-container shadow-sm flex flex-col gap-space-sm h-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-2 border-b border-surface-container/60 gap-2">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-[20px]">data_object</span>
          <div>
            <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold text-xs">
              Event Parameters: <span className="text-primary font-mono">{event.name}</span>
            </h2>
            <div className="text-[11px] text-on-surface-variant font-mono">
              Timestamp: {event.timestamp} | Conforms to strict Zod Contract
            </div>
          </div>
        </div>
        <span className="px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 text-[11px] font-mono flex items-center gap-1 self-start sm:self-auto">
          <span className="material-symbols-outlined text-[13px]">verified</span>
          Schema Validated
        </span>
      </div>

      <div className="flex flex-col gap-3">
        <div>
          <h3 className="font-label-caps text-label-caps text-on-surface-variant uppercase text-[10px] mb-1.5">
            Event Parameters ({Object.keys(event.parameters).length})
          </h3>
          <div className="bg-surface-container/60 rounded-lg border border-surface-container overflow-hidden">
            <table className="w-full text-left font-mono text-xs">
              <thead className="bg-surface-container border-b border-surface-container-high text-on-surface-variant text-[10px] uppercase">
                <tr>
                  <th className="py-2 px-3">Parameter Key</th>
                  <th className="py-2 px-3">Value</th>
                  <th className="py-2 px-3 text-right">Type</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container/60">
                {Object.entries(event.parameters).map(([k, v]) => (
                  <tr key={k} className="hover:bg-surface-container/40">
                    <td className="py-2 px-3 text-on-surface font-medium">{k}</td>
                    <td className="py-2 px-3 text-primary">{String(v)}</td>
                    <td className="py-2 px-3 text-right text-on-surface-variant/70 text-[10px]">{typeof v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h3 className="font-label-caps text-label-caps text-on-surface-variant uppercase text-[10px] mb-1.5">
            User Properties ({Object.keys(event.userProperties).length})
          </h3>
          <div className="bg-surface-container/60 rounded-lg border border-surface-container overflow-hidden">
            <table className="w-full text-left font-mono text-xs">
              <tbody className="divide-y divide-surface-container/60">
                {Object.entries(event.userProperties).map(([k, v]) => (
                  <tr key={k} className="hover:bg-surface-container/40">
                    <td className="py-2 px-3 text-on-surface font-medium w-1/3">{k}</td>
                    <td className="py-2 px-3 text-tertiary">{String(v)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
