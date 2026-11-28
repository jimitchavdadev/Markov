export function StorageGaugeCard() {
  return (
    <div className="lg:col-span-4 bg-surface-container-low rounded-xl p-space-md md:p-space-lg flex flex-col justify-between shadow-sm border border-surface-container">
      <div>
        <div className="flex items-center justify-between mb-space-sm">
          <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider font-semibold">
            Hard Disk Footprint (Sandbox Profile)
          </span>
          <span className="font-code-compact text-code-compact text-primary px-1.5 py-0.5 rounded bg-primary/10 border border-primary/20 font-semibold">
            1,024 MB TEST CAP
          </span>
        </div>
        <p className="font-body-muted text-body-muted text-on-surface-variant text-xs">
          Simulated resource allocation for testing edge micro-VM limits. Production analytics clusters scale into multi-TB OLAP storage without caps.
        </p>

        {/* Radial Gauge Visualization */}
        <div className="flex flex-col items-center justify-center my-space-md relative">
          <svg className="w-44 h-44 -rotate-90 transform" viewBox="0 0 120 120">
            {/* Background Track */}
            <circle
              className="text-surface-container stroke-current"
              cx="60"
              cy="60"
              fill="transparent"
              r="50"
              strokeWidth="10"
            />
            {/* Safe Zone (40.8%) */}
            <circle
              className="text-primary stroke-current transition-all duration-1000"
              cx="60"
              cy="60"
              fill="transparent"
              r="50"
              strokeDasharray="314.16"
              strokeDashoffset="185.98"
              strokeLinecap="round"
              strokeWidth="10"
            />
            {/* Eviction Trigger Point Line (950MB = ~92.7% -> rotate 334 deg) */}
            <line
              className="text-error"
              stroke="currentColor"
              strokeWidth="2"
              transform="rotate(334, 60, 60)"
              x1="60"
              x2="60"
              y1="10"
              y2="2"
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
            <span className="font-display-lg text-display-lg font-bold text-on-surface tracking-tight">
              40.8%
            </span>
            <span className="font-code-compact text-code-compact text-on-surface-variant">
              418.6 MB Used
            </span>
            <span className="font-code-compact text-code-compact text-tertiary">
              605.4 MB Headroom
            </span>
          </div>
        </div>
      </div>

      <div className="bg-surface-container p-space-sm rounded-lg space-y-1.5 font-code-compact text-code-compact border border-surface-container/60 text-xs">
        <div className="flex justify-between items-center">
          <span className="text-on-surface-variant flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-primary" />
            Safe Allocation
          </span>
          <span className="text-on-surface font-mono">&lt; 850.0 MB</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-on-surface-variant flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-error" />
            Eviction Threshold
          </span>
          <span className="text-error font-medium font-mono">950.0 MB (Hard)</span>
        </div>
        <div className="flex justify-between items-center text-outline text-[10px] pt-1 border-t border-surface-container/40">
          <span>MICRO_VM_RAM_LIMIT</span>
          <span className="font-mono">512 MB OS / 1 GB DISK</span>
        </div>
      </div>
    </div>
  );
}
