export function PipelineStages() {
  return (
    <div className="bg-surface-container-low rounded-lg p-space-md shadow-sm border border-surface-container">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-space-sm">
        <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
          Execution Flow (L-to-R Async Microtask Queue)
        </span>
        <span className="font-code-compact text-code-compact text-tertiary flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-tertiary animate-pulse" />
          Non-blocking via requestIdleCallback
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
        {/* Stage 01: Consent Guard */}
        <div className="bg-surface-container rounded-lg p-space-md flex flex-col justify-between hover:bg-surface-container-high transition-all border border-surface-container">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-label-caps text-label-caps bg-primary/10 text-primary px-1.5 py-0.5 rounded border border-primary/20">
                Stage 01
              </span>
              <span className="material-symbols-outlined text-[18px] text-primary">
                policy
              </span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold mb-1">
              Consent Guard
            </h3>
            <p className="font-code-compact text-code-compact text-on-surface-variant leading-relaxed">
              Checks <code className="text-tertiary">navigator.doNotTrack</code> and window CMP consent status. Stalls or strips downstream marketing triggers if denied.
            </p>
          </div>
          <div className="mt-space-md pt-space-xs bg-surface-container-lowest/50 p-space-xs rounded flex items-center justify-between font-code-compact text-code-compact border border-surface-container">
            <span className="text-on-surface-variant">strictGDPR: <span className="text-primary font-semibold">true</span></span>
            <span className="text-primary font-bold">PASS</span>
          </div>
        </div>

        {/* Stage 02: PII Scrub Engine */}
        <div className="bg-surface-container rounded-lg p-space-md flex flex-col justify-between hover:bg-surface-container-high transition-all border border-surface-container">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-label-caps text-label-caps bg-tertiary/10 text-tertiary px-1.5 py-0.5 rounded border border-tertiary/20">
                Stage 02
              </span>
              <span className="material-symbols-outlined text-[18px] text-tertiary">
                cleaning_services
              </span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold mb-1">
              PII Scrub Engine
            </h3>
            <p className="font-code-compact text-code-compact text-on-surface-variant leading-relaxed">
              Regex scrub of email, credit card Luhn patterns, and authorization headers from event metadata, URL queries, and payload props.
            </p>
          </div>
          <div className="mt-space-md pt-space-xs bg-surface-container-lowest/50 p-space-xs rounded flex items-center justify-between font-code-compact text-code-compact border border-surface-container">
            <span className="text-on-surface-variant">Regex: <span className="text-tertiary font-mono">RFC 5322</span></span>
            <span className="text-primary font-bold">0 Redactions</span>
          </div>
        </div>

        {/* Stage 03: Payload Compression */}
        <div className="bg-surface-container rounded-lg p-space-md flex flex-col justify-between hover:bg-surface-container-high transition-all border border-surface-container">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-label-caps text-label-caps bg-secondary-container text-on-secondary-container px-1.5 py-0.5 rounded">
                Stage 03
              </span>
              <span className="material-symbols-outlined text-[18px] text-secondary">
                compress
              </span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold mb-1">
              Payload Compression
            </h3>
            <p className="font-code-compact text-code-compact text-on-surface-variant leading-relaxed">
              Client-side lightweight dictionary compression via zstd / fflate before transit. Minimizes transmission byte overhead.
            </p>
          </div>
          <div className="mt-space-md pt-space-xs bg-surface-container-lowest/50 p-space-xs rounded flex items-center justify-between font-code-compact text-code-compact border border-surface-container">
            <span className="text-on-surface-variant">Ratio: <span className="text-secondary font-mono">72.4%</span></span>
            <span className="text-primary font-mono font-bold">-1.2 kB</span>
          </div>
        </div>

        {/* Stage 04: Beacon Transport */}
        <div className="bg-surface-container rounded-lg p-space-md flex flex-col justify-between hover:bg-surface-container-high transition-all border border-surface-container">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-label-caps text-label-caps bg-primary/10 text-primary px-1.5 py-0.5 rounded border border-primary/20">
                Stage 04
              </span>
              <span className="material-symbols-outlined text-[18px] text-primary">
                send
              </span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold mb-1">
              Beacon Transport
            </h3>
            <p className="font-code-compact text-code-compact text-on-surface-variant leading-relaxed">
              Dispatches sub-millisecond <code className="text-primary">navigator.sendBeacon()</code>. Automatic fallback to WebSocket and fetch keepalive.
            </p>
          </div>
          <div className="mt-space-md pt-space-xs bg-surface-container-lowest/50 p-space-xs rounded flex items-center justify-between font-code-compact text-code-compact border border-surface-container">
            <span className="text-on-surface-variant">Transport: <span className="text-primary">sendBeacon</span></span>
            <span className="text-primary font-bold">0.14ms</span>
          </div>
        </div>
      </div>
    </div>
  );
}
