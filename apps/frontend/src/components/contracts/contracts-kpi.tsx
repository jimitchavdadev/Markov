export function ContractsKpi() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-space-md items-stretch mb-space-md">
      {/* Scope Summary Card (4 cols) */}
      <div className="xl:col-span-4 bg-surface-container-low p-space-md rounded-lg flex flex-col justify-between border border-surface-container shadow-sm">
        <div>
          <div className="flex items-center gap-space-xs mb-1">
            <span className="font-label-caps text-label-caps text-tertiary uppercase tracking-wider">
              Registry Architecture
            </span>
            <span className="font-code-compact text-code-compact text-on-surface-variant">
              • STRICT RUNTIME ZOD
            </span>
          </div>
          <h2 className="font-headline-md text-headline-md text-on-surface tracking-tight mb-2">
            Event Contracts Registry
          </h2>
          <p className="font-body-muted text-body-muted text-on-surface-variant leading-relaxed">
            Deterministic schemas distributed across edge nodes with zero un-typed client payloads permitted past ingress.
          </p>
        </div>
        <div className="flex items-center gap-space-sm mt-space-md pt-space-sm bg-surface-container-lowest/60 p-space-xs rounded border border-surface-container font-code-compact text-code-compact">
          <span className="text-primary font-bold">5 Active Contracts</span>
          <span className="text-on-surface-variant">•</span>
          <span className="text-on-surface-variant">
            SHA-256 Digest: <span className="text-secondary font-mono">c8f9b...a102</span>
          </span>
        </div>
      </div>

      {/* KPI Metric Strip (8 cols / 3 cards) */}
      <div className="xl:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-space-md">
        {/* Adherence Rate */}
        <div className="bg-surface-container-low p-space-md rounded-lg flex flex-col justify-between border border-surface-container shadow-sm">
          <div className="flex items-center justify-between">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">
              Adherence Rate
            </span>
            <span className="material-symbols-outlined text-[18px] text-primary">
              verified_user
            </span>
          </div>
          <div className="my-space-xs">
            <div className="font-display-lg text-display-lg text-primary tracking-tight font-semibold">
              99.98%
            </div>
            <div className="font-code-compact text-code-compact text-on-surface-variant flex items-center gap-1 mt-1">
              <span className="text-primary font-bold">↑ 0.04%</span> vs past 24h rolling avg
            </div>
          </div>
          <div className="w-full bg-surface-container h-1 rounded overflow-hidden">
            <div className="bg-primary h-full rounded" style={{ width: "99.98%" }} />
          </div>
        </div>

        {/* Quarantined DLQ */}
        <div className="bg-surface-container-low p-space-md rounded-lg flex flex-col justify-between border border-surface-container shadow-sm">
          <div className="flex items-center justify-between">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">
              Quarantined (DLQ)
            </span>
            <span className="material-symbols-outlined text-[18px] text-tertiary">
              warning
            </span>
          </div>
          <div className="my-space-xs">
            <div className="font-display-lg text-display-lg text-tertiary tracking-tight font-semibold flex items-baseline gap-1">
              14 <span className="font-headline-sm text-headline-sm text-on-surface-variant font-normal">warns</span>
            </div>
            <div className="font-code-compact text-code-compact text-on-surface-variant flex items-center gap-1 mt-1">
              Dead-letter partition: <code className="text-secondary font-mono">dlq.contracts</code>
            </div>
          </div>
          <div className="flex items-center justify-between text-code-compact font-code-compact text-on-surface-variant">
            <span>Payload salvageable</span>
            <span className="text-primary cursor-pointer hover:underline">Re-route 14</span>
          </div>
        </div>

        {/* Breaking Changes */}
        <div className="bg-surface-container-low p-space-md rounded-lg flex flex-col justify-between border border-surface-container shadow-sm">
          <div className="flex items-center justify-between">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">
              Breaking Changes
            </span>
            <span className="material-symbols-outlined text-[18px] text-primary">
              security
            </span>
          </div>
          <div className="my-space-xs">
            <div className="font-display-lg text-display-lg text-on-surface tracking-tight font-semibold flex items-baseline gap-1">
              0 <span className="font-headline-sm text-headline-sm text-primary font-normal">violations</span>
            </div>
            <div className="font-code-compact text-code-compact text-primary flex items-center gap-1 mt-1">
              Backward compatibility locked
            </div>
          </div>
          <div className="flex items-center gap-1 text-code-compact font-code-compact text-on-surface-variant">
            <span className="material-symbols-outlined text-[14px] text-primary">task_alt</span>
            <span>Semantic SemVer strictly v2.x</span>
          </div>
        </div>
      </div>
    </div>
  );
}
