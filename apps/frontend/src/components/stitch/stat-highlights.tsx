interface StatHighlightsProps {
  velocity: number;
}

export function StatHighlights({ velocity }: StatHighlightsProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-space-sm mb-space-md">
      <div className="bg-surface-container-low p-space-sm rounded flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Stream Velocity</span>
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
          </span>
        </div>
        <div className="mt-space-xs flex items-baseline gap-1">
          <span className="font-headline-md text-headline-md text-on-surface font-semibold tracking-tight">
            {velocity.toLocaleString()}
          </span>
          <span className="font-code-compact text-code-compact text-primary">ev/s</span>
        </div>
        <div className="font-code-compact text-code-compact text-on-surface-variant flex items-center justify-between mt-0.5">
          <span>peak 34.2k</span>
          <span className="text-primary font-medium">+4.8%</span>
        </div>
      </div>

      <div className="bg-surface-container-low p-space-sm rounded flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">p95 Ingestion Lag</span>
          <span className="material-symbols-outlined text-[15px] text-tertiary">bolt</span>
        </div>
        <div className="mt-space-xs flex items-baseline gap-1">
          <span className="font-headline-md text-headline-md text-on-surface font-semibold tracking-tight">0.34</span>
          <span className="font-code-compact text-code-compact text-tertiary">ms</span>
        </div>
        <div className="font-code-compact text-code-compact text-on-surface-variant flex items-center justify-between mt-0.5">
          <span>sub-ms SLA: 99.99%</span>
          <span className="text-tertiary font-medium">p99: 0.81ms</span>
        </div>
      </div>

      <div className="bg-surface-container-low p-space-sm rounded flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Bus Backpressure</span>
          <span className="font-code-compact text-code-compact text-primary">3/3 Nodes</span>
        </div>
        <div className="mt-space-xs flex items-baseline gap-1">
          <span className="font-headline-md text-headline-md text-on-surface font-semibold tracking-tight">12%</span>
          <span className="font-code-compact text-code-compact text-on-surface-variant">buffer</span>
        </div>
        <div className="w-full bg-surface-container-highest h-1 rounded-full overflow-hidden mt-1.5">
          <div className="bg-primary h-full rounded-full transition-all duration-500" style={{ width: "12%" }} />
        </div>
      </div>

      <div className="bg-surface-container-low p-space-sm rounded flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Dropped Packets</span>
          <span className="material-symbols-outlined text-[15px] text-primary">verified_user</span>
        </div>
        <div className="mt-space-xs flex items-baseline gap-1">
          <span className="font-headline-md text-headline-md text-on-surface font-semibold tracking-tight">0</span>
          <span className="font-code-compact text-code-compact text-primary">faults</span>
        </div>
        <div className="font-code-compact text-code-compact text-on-surface-variant flex items-center justify-between mt-0.5">
          <span>Retries handled</span>
          <span className="text-on-surface font-medium">0.00% err</span>
        </div>
      </div>

      <div className="bg-surface-container-low p-space-sm rounded flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Disk IP Footprint</span>
          <span className="material-symbols-outlined text-[15px] text-secondary">shield_lock</span>
        </div>
        <div className="mt-space-xs flex items-baseline gap-1">
          <span className="font-headline-md text-headline-md text-primary font-semibold tracking-tight">Zero PII</span>
        </div>
        <div className="font-code-compact text-code-compact text-on-surface-variant flex items-center justify-between mt-0.5">
          <span>Raw IP Purged</span>
          <span className="text-secondary font-medium">Blake3+Salt</span>
        </div>
      </div>

      <div className="bg-surface-container-low p-space-sm rounded flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Redpanda Cluster</span>
          <span className="inline-block w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(78,222,163,0.5)]" />
        </div>
        <div className="mt-space-xs flex items-baseline gap-1">
          <span className="font-headline-md text-headline-md text-on-surface font-semibold tracking-tight">849.2k</span>
          <span className="font-code-compact text-code-compact text-on-surface-variant">offset</span>
        </div>
        <div className="font-code-compact text-code-compact text-on-surface-variant flex items-center justify-between mt-0.5">
          <span>Partitions: 16</span>
          <span className="text-primary font-medium">SYNC OK</span>
        </div>
      </div>
    </div>
  );
}

export const StitchStatHighlights = StatHighlights;

