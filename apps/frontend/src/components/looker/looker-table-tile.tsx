import type { ChannelRow } from "./types";

interface LookerTableTileProps {
  channelData: ChannelRow[];
  onDrillDown: (channel: string) => void;
}

export function LookerTableTile({
  channelData,
  onDrillDown,
}: LookerTableTileProps) {
  let runningTotal = 0;

  return (
    <div className="bg-surface-container-low rounded-xl p-space-md border border-surface-container shadow-sm flex flex-col gap-space-sm mb-space-md">
      <div className="flex items-center justify-between pb-2 border-b border-surface-container/60">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-[18px]">table_view</span>
          <h3 className="font-headline-sm text-headline-sm font-semibold text-on-surface text-xs">
            Looker Data Grid &amp; Table Calculations (Running Total &amp; Conversion Rate)
          </h3>
        </div>
        <span className="font-code-compact text-[10px] text-on-surface-variant font-mono">
          Click row to drill down into raw events
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left font-code-compact text-code-compact text-xs border-collapse">
          <thead>
            <tr className="border-b border-surface-container text-on-surface-variant font-label-caps uppercase text-[10px]">
              <th className="py-2.5 px-3">Acquisition Channel (Dimension)</th>
              <th className="py-2.5 px-3 text-right">Sessions (Measure)</th>
              <th className="py-2.5 px-3 text-right">Conv Rate (Measure)</th>
              <th className="py-2.5 px-3 text-right">Gross Revenue (Measure)</th>
              <th className="py-2.5 px-3 text-right">Running Total (Table Calc)</th>
              <th className="py-2.5 px-3 text-center">Drill Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-container/60 font-mono">
            {channelData.map((row) => {
              runningTotal += row.revenue;
              return (
                <tr key={row.channel} className="hover:bg-surface-container/60 transition-colors">
                  <td className="py-2.5 px-3 font-sans font-medium text-on-surface">
                    {row.channel}
                  </td>
                  <td className="py-2.5 px-3 text-right text-on-surface-variant">
                    {row.sessions.toLocaleString()}
                  </td>
                  <td className="py-2.5 px-3 text-right text-primary font-semibold">
                    {row.conversionRate.toFixed(1)}%
                  </td>
                  <td className="py-2.5 px-3 text-right text-on-surface font-semibold">
                    ${row.revenue.toLocaleString()}
                  </td>
                  <td className="py-2.5 px-3 text-right text-tertiary">
                    ${runningTotal.toLocaleString()}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    <button
                      type="button"
                      onClick={() => onDrillDown(row.channel)}
                      className="px-2 py-0.5 rounded bg-surface-container hover:bg-primary/20 text-on-surface hover:text-primary text-[10px] border border-surface-container-high transition-colors"
                    >
                      Inspect Raw Events
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
