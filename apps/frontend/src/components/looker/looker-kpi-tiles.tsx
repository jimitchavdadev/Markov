interface LookerKpiTilesProps {
  onDrillDown: (metric: string, value: string) => void;
}

export function LookerKpiTiles({ onDrillDown }: LookerKpiTilesProps) {
  const kpis = [
    {
      title: "Total Revenue (Sum)",
      value: "$396,700.00",
      calc: "+24.8% vs last month",
      explore: "marketing_acquisition",
      isPositive: true,
      calcLabel: "Table Calc: period_over_period",
    },
    {
      title: "Avg Conversion Rate",
      value: "3.64%",
      calc: "+0.82% vs benchmark",
      explore: "marketing_acquisition",
      isPositive: true,
      calcLabel: "Table Calc: delta_from_target",
    },
    {
      title: "Active Ingestion Streams",
      value: "24,850 ev/s",
      calc: "p95 0.38ms edge latency",
      explore: "events_telemetry",
      isPositive: true,
      calcLabel: "Live OLAP Stream",
    },
    {
      title: "Overall Ad ROAS",
      value: "4.21x",
      calc: "+0.45x Shapley increment",
      explore: "attribution_models",
      isPositive: true,
      calcLabel: "Table Calc: dda_roas",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-sm mb-space-md">
      {kpis.map((k, idx) => (
        <div
          key={idx}
          onClick={() => onDrillDown(k.title, k.value)}
          className="bg-surface-container-low p-space-md rounded-xl border border-surface-container shadow-sm flex flex-col justify-between hover:border-primary/40 hover:bg-surface-container/50 transition-all cursor-pointer group"
        >
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="font-label-caps text-label-caps text-on-surface-variant uppercase text-[10px]">
                {k.title}
              </span>
              <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary text-[14px] transition-colors">
                open_in_new
              </span>
            </div>
            <div className="font-headline-md text-headline-md font-bold text-on-surface font-mono tracking-tight">
              {k.value}
            </div>
          </div>
          <div className="pt-2 border-t border-surface-container/60 mt-2 flex items-center justify-between text-[11px]">
            <span className="font-semibold text-primary">{k.calc}</span>
            <span className="text-[10px] text-on-surface-variant font-mono">{k.calcLabel}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
