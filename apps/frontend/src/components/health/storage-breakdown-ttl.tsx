export function StorageBreakdownTtl() {
  return (
    <div className="lg:col-span-8 flex flex-col justify-between gap-space-md">
      {/* Granular Disk Partition Stack */}
      <div className="bg-surface-container-low rounded-xl p-space-md md:p-space-lg shadow-sm border border-surface-container">
        <div className="flex items-center justify-between mb-space-sm">
          <div className="flex items-center gap-space-xs">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider font-semibold">
              Granular Storage Breakdown
            </span>
            <span className="px-1.5 py-0.5 rounded bg-surface-container-high text-on-surface-variant font-code-compact text-code-compact border border-surface-container text-[10px]">
              Sandbox Test Profile
            </span>
          </div>
          <span className="font-code-compact text-code-compact text-on-surface text-xs">
            Target cap: 1,024.0 MB (Uncapped in Prod)
          </span>
        </div>

        {/* Multi-segment Progress Bar */}
        <div className="w-full h-3 bg-surface-container rounded-full flex overflow-hidden gap-0.5 mb-space-md">
          <div className="h-full bg-primary transition-all duration-500" style={{ width: "20.5%" }} title="Event Payloads: 210 MB" />
          <div className="h-full bg-tertiary transition-all duration-500" style={{ width: "9.2%" }} title="Compressed Sessions: 94 MB" />
          <div className="h-full bg-secondary transition-all duration-500" style={{ width: "6.6%" }} title="Tag Dispatch Logs: 68 MB" />
          <div className="h-full bg-on-surface-variant transition-all duration-500" style={{ width: "4.5%" }} title="Schema Indexes: 46.6 MB" />
          <div className="h-full bg-transparent flex-1" title="Available Headroom: 605.4 MB" />
        </div>

        {/* Granular Legend Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-space-sm font-code-compact text-code-compact">
          <div className="bg-surface-container p-space-sm rounded-lg border border-surface-container/60">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-on-surface-variant text-xs">Event Payloads</span>
            </div>
            <div className="font-code-default text-code-default font-semibold text-on-surface">210.0 MB</div>
            <div className="text-[10px] text-primary">50.2% of usage</div>
          </div>

          <div className="bg-surface-container p-space-sm rounded-lg border border-surface-container/60">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="w-2 h-2 rounded-full bg-tertiary" />
              <span className="text-on-surface-variant text-xs">Sessions</span>
            </div>
            <div className="font-code-default text-code-default font-semibold text-on-surface">94.0 MB</div>
            <div className="text-[10px] text-tertiary">22.5% of usage</div>
          </div>

          <div className="bg-surface-container p-space-sm rounded-lg border border-surface-container/60">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="w-2 h-2 rounded-full bg-secondary" />
              <span className="text-on-surface-variant text-xs">Tag Logs</span>
            </div>
            <div className="font-code-default text-code-default font-semibold text-on-surface">68.0 MB</div>
            <div className="text-[10px] text-secondary">16.2% of usage</div>
          </div>

          <div className="bg-surface-container p-space-sm rounded-lg border border-surface-container/60">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="w-2 h-2 rounded-full bg-on-surface-variant" />
              <span className="text-on-surface-variant text-xs">B-Tree Indexes</span>
            </div>
            <div className="font-code-default text-code-default font-semibold text-on-surface">46.6 MB</div>
            <div className="text-[10px] text-on-surface-variant">11.1% of usage</div>
          </div>
        </div>
      </div>

      {/* Rolling TTL Eviction Visualizer */}
      <div className="bg-surface-container-low rounded-xl p-space-md md:p-space-lg shadow-sm border border-surface-container">
        <div className="flex items-center justify-between mb-space-sm">
          <div className="flex items-center gap-2">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider font-semibold">
              Rolling TTL Eviction Visualizer
            </span>
            <span className="px-1.5 py-0.5 rounded bg-surface-container text-tertiary font-code-compact text-code-compact border border-surface-container text-xs">
              30-Day Rolling Window
            </span>
          </div>
          <span className="font-code-compact text-code-compact text-primary text-xs font-medium">
            Production: Multi-TB ClickHouse / OLAP
          </span>
        </div>

        <p className="font-body-muted text-body-muted text-on-surface-variant mb-space-md text-xs leading-relaxed">
          In local testing sandbox, partitions older than 30 days condense or drop when testing hard limits. In production deployment, analytics persist without caps across Terabyte-scale OLAP tables and S3 Parquet lakes.
        </p>

        {/* Timeline Chart Simulation (SVG Inline Spark/Area) */}
        <div className="bg-surface-container rounded-lg p-space-sm border border-surface-container/60">
          <div className="flex items-center justify-between text-[11px] font-code-compact text-outline mb-2">
            <span>Day -30 (Eviction Zone)</span>
            <span>Day -15 (Steady State)</span>
            <span className="text-primary font-medium">Day 0 (Live Ingestion)</span>
          </div>

          <div className="w-full h-16 relative">
            <svg className="w-full h-full text-primary" preserveAspectRatio="none" viewBox="0 0 500 64">
              <defs>
                <linearGradient id="storage-gradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              {/* Eviction cutoff dashed line */}
              <line stroke="#ffb4ab" strokeDasharray="3,3" strokeWidth="1" x1="0" x2="500" y1="6" y2="6" />
              <polygon
                fill="url(#storage-gradient)"
                points="0,64 0,42 50,44 100,40 150,46 200,38 250,35 300,32 350,30 400,28 450,26 500,24 500,64"
              />
              <polyline
                fill="none"
                points="0,42 50,44 100,40 150,46 200,38 250,35 300,32 350,30 400,28 450,26 500,24"
                stroke="var(--color-primary)"
                strokeLinecap="round"
                strokeWidth="2"
              />
            </svg>
          </div>

          <div className="flex flex-wrap items-center justify-between pt-2 text-[10px] font-code-compact gap-1">
            <span className="text-error flex items-center gap-1 font-medium">
              <span className="material-symbols-outlined text-[12px]">flag</span>
              950 MB Sandbox Cap
            </span>
            <span className="text-on-surface-variant">Growth Rate: ~8.4 MB / day</span>
            <span className="text-secondary font-medium">Production: Uncapped Multi-TB</span>
          </div>
        </div>
      </div>
    </div>
  );
}
