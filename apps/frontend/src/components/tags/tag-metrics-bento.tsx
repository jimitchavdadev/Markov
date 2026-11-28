export function TagMetricsBento() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md mb-space-md">
      {/* Card 1: Active Dispatchers */}
      <div className="bg-surface-container-low p-space-md md:p-space-lg rounded-xl flex flex-col justify-between shadow-sm relative overflow-hidden border border-surface-container">
        <div className="flex items-center justify-between mb-space-sm">
          <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
            Active Edge Dispatchers
          </span>
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
          </span>
        </div>
        <div className="flex items-baseline gap-space-sm">
          <span className="font-display-lg text-display-lg text-on-surface font-bold tracking-tight">
            8 Online
          </span>
          <span className="font-code-compact text-code-compact text-primary bg-primary/10 px-1.5 py-0.5 rounded border border-primary/20">
            100% Healthy
          </span>
        </div>
        <p className="font-body-muted text-body-muted text-on-surface-variant mt-space-xs truncate">
          Meta CAPI, Google Ads, Segment, Slack, BigQuery, Amplitude, Snowflake
        </p>
        <div className="mt-space-md pt-space-xs flex items-center justify-between text-on-surface-variant font-code-compact text-code-compact border-t border-surface-container">
          <span>Worker Pool: edge-iad-04</span>
          <span className="text-tertiary">Rust + WASM</span>
        </div>
      </div>

      {/* Card 2: Edge Processing Speed with Sparkline */}
      <div className="bg-surface-container-low p-space-md md:p-space-lg rounded-xl flex flex-col justify-between shadow-sm relative overflow-hidden border border-surface-container">
        <div className="flex items-center justify-between mb-space-sm">
          <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
            Edge Processing Speed
          </span>
          <span className="font-code-compact text-code-compact text-tertiary">
            p50 / p95: 1.1ms / 2.3ms
          </span>
        </div>
        <div className="flex items-baseline justify-between">
          <div className="flex items-baseline gap-space-sm">
            <span className="font-display-lg text-display-lg text-on-surface font-bold tracking-tight">
              1.1ms
            </span>
            <span className="font-body-muted text-body-muted text-on-surface-variant">
              median dispatch
            </span>
          </div>
          {/* Micro Sparkline SVG */}
          <div className="w-24 h-8 flex items-end">
            <svg className="w-full h-8 text-primary overflow-visible" fill="none" viewBox="0 0 100 30">
              <path
                d="M0 24 Q 15 22, 28 14 T 55 18 T 80 8 L 100 6"
                stroke="var(--color-primary)"
                strokeLinecap="round"
                strokeWidth="2"
              />
              <path
                d="M0 24 Q 15 22, 28 14 T 55 18 T 80 8 L 100 6 L 100 30 L 0 30 Z"
                fill="var(--color-primary)"
                fillOpacity="0.1"
              />
              <circle cx="100" cy="6" fill="var(--color-primary)" r="3" />
            </svg>
          </div>
        </div>
        <div className="mt-space-md pt-space-xs flex items-center justify-between font-code-compact text-code-compact text-on-surface-variant border-t border-surface-container">
          <span className="flex items-center gap-1 text-primary">
            <span className="material-symbols-outlined text-[14px]">check_circle</span>
            Zero cold starts
          </span>
          <span className="text-primary">-18% vs client tag</span>
        </div>
      </div>

      {/* Card 3: Tag Delivery Success */}
      <div className="bg-surface-container-low p-space-md md:p-space-lg rounded-xl flex flex-col justify-between shadow-sm relative overflow-hidden border border-surface-container">
        <div className="flex items-center justify-between mb-space-sm">
          <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
            Tag Delivery Success
          </span>
          <span className="px-1.5 py-0.5 rounded bg-surface-container font-code-compact text-code-compact text-on-surface border border-surface-container">
            Last 24h
          </span>
        </div>
        <div className="flex items-baseline gap-space-sm">
          <span className="font-display-lg text-display-lg text-on-surface font-bold tracking-tight">
            99.94%
          </span>
          <span className="font-code-compact text-code-compact text-secondary">
            4.2M events
          </span>
        </div>
        <div className="w-full bg-surface-container-highest h-1.5 rounded-full mt-space-sm overflow-hidden flex">
          <div className="bg-primary h-full" style={{ width: "99.94%" }} />
          <div className="bg-error h-full" style={{ width: "0.06%" }} />
        </div>
        <div className="mt-space-md pt-space-xs flex items-center justify-between font-code-compact text-code-compact text-on-surface-variant border-t border-surface-container">
          <span>DLQ: 0 payloads dropped</span>
          <span className="text-on-surface">Queue depth: 3ms</span>
        </div>
      </div>
    </div>
  );
}
