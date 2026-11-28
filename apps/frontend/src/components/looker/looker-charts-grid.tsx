import type { ChannelRow } from "./types";

interface LookerChartsGridProps {
  channelData: ChannelRow[];
  selectedChannel: string | null;
  onSelectChannel: (channel: string) => void;
}

export function LookerChartsGrid({
  channelData,
  selectedChannel,
  onSelectChannel,
}: LookerChartsGridProps) {
  const maxRevenue = Math.max(...channelData.map((c) => c.revenue));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md mb-space-md">
      {/* Bar Chart Tile: Cross-Filtering enabled */}
      <div className="lg:col-span-8 bg-surface-container-low rounded-xl p-space-md border border-surface-container shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between pb-2 border-b border-surface-container/60 mb-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[18px]">bar_chart</span>
            <h3 className="font-headline-sm text-headline-sm font-semibold text-on-surface text-xs">
              Revenue by Acquisition Channel (Click Bar to Cross-Filter)
            </h3>
          </div>
          <span className="font-code-compact text-[10px] text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/20">
            Interactive Cross-Filter
          </span>
        </div>

        <div className="flex flex-col gap-3">
          {channelData.map((c) => {
            const isSelected = selectedChannel === c.channel;
            const pct = (c.revenue / maxRevenue) * 100;

            return (
              <div
                key={c.channel}
                onClick={() => onSelectChannel(c.channel)}
                className={`p-2 rounded-lg border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-secondary-container/30 border-secondary"
                    : "bg-surface-container/40 border-surface-container hover:border-surface-container-high hover:bg-surface-container/80"
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1 font-mono">
                  <span className="text-on-surface font-medium font-sans">{c.channel}</span>
                  <span className="text-primary font-semibold">
                    ${c.revenue.toLocaleString()} ({c.sharePct}%)
                  </span>
                </div>
                <div className="w-full bg-surface-container-high h-2.5 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${pct}%` }}
                    className={`h-full transition-all duration-500 rounded-full ${
                      isSelected ? "bg-secondary" : "bg-primary"
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Conversion Funnel Tile */}
      <div className="lg:col-span-4 bg-surface-container-low rounded-xl p-space-md border border-surface-container shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between pb-2 border-b border-surface-container/60 mb-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[18px]">filter_alt</span>
            <h3 className="font-headline-sm text-headline-sm font-semibold text-on-surface text-xs">
              Checkout Funnel Velocity
            </h3>
          </div>
          <span className="font-code-compact text-[10px] text-on-surface-variant font-mono">
            Table Calc: dropoff
          </span>
        </div>

        <div className="flex flex-col gap-2.5 font-mono text-xs">
          <div className="p-2.5 bg-surface-container/60 rounded border border-surface-container">
            <div className="flex justify-between text-on-surface mb-1">
              <span>1. Item View</span>
              <span className="font-semibold text-primary">98,400 (100%)</span>
            </div>
            <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
              <div className="bg-primary h-full w-full" />
            </div>
          </div>
          <div className="p-2.5 bg-surface-container/60 rounded border border-surface-container">
            <div className="flex justify-between text-on-surface mb-1">
              <span>2. Add to Cart</span>
              <span className="font-semibold text-primary">34,200 (34.8%)</span>
            </div>
            <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
              <div className="bg-primary h-full w-[34.8%]" />
            </div>
          </div>
          <div className="p-2.5 bg-surface-container/60 rounded border border-surface-container">
            <div className="flex justify-between text-on-surface mb-1">
              <span>3. Checkout</span>
              <span className="font-semibold text-primary">18,900 (19.2%)</span>
            </div>
            <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
              <div className="bg-primary h-full w-[19.2%]" />
            </div>
          </div>
          <div className="p-2.5 bg-surface-container/60 rounded border border-surface-container">
            <div className="flex justify-between text-on-surface mb-1">
              <span>4. Purchase</span>
              <span className="font-semibold text-secondary">11,420 (11.6%)</span>
            </div>
            <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
              <div className="bg-secondary h-full w-[11.6%]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
