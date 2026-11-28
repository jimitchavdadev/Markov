export function ComplianceCards() {
  return (
    <div className="lg:col-span-7 flex flex-col justify-between gap-space-sm bg-surface-container-lowest p-space-md md:p-space-lg rounded-xl shadow-sm border border-surface-container">
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-space-xs">
          <span className="material-symbols-outlined text-[20px] text-primary">gavel</span>
          <h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
            Statutory Privacy Certifications
          </h3>
        </div>
        <span className="font-code-compact text-code-compact text-primary px-1.5 py-0.5 rounded bg-primary/10 border border-primary/20 font-semibold">
          All Pass
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
        {/* Card 1: GDPR Article 25 */}
        <div className="bg-surface-container-low rounded-lg p-space-md flex flex-col justify-between border border-surface-container/60">
          <div className="flex items-center justify-between mb-space-sm">
            <span className="material-symbols-outlined text-primary text-[20px]">policy</span>
            <span className="font-code-compact text-code-compact text-primary px-1.5 py-0.5 rounded bg-primary/10 border border-primary/20 font-medium">
              PASS
            </span>
          </div>
          <div>
            <div className="font-headline-sm text-headline-sm text-on-surface font-semibold mb-1">
              GDPR Article 25
            </div>
            <p className="font-body-muted text-body-muted text-on-surface-variant text-xs leading-relaxed">
              Full Privacy-by-Design implementation. Hardware-level IP scrubbing ensures no raw network descriptors enter persistence tiers.
            </p>
          </div>
          <div className="mt-space-sm pt-space-xs font-code-compact text-code-compact text-outline flex items-center justify-between border-t border-surface-container/40">
            <span>Recital 26 Exempt</span>
            <span className="text-on-surface font-medium">100% Anonymized</span>
          </div>
        </div>

        {/* Card 2: CCPA / CPRA */}
        <div className="bg-surface-container-low rounded-lg p-space-md flex flex-col justify-between border border-surface-container/60">
          <div className="flex items-center justify-between mb-space-sm">
            <span className="material-symbols-outlined text-tertiary text-[20px]">gavel</span>
            <span className="font-code-compact text-code-compact text-tertiary px-1.5 py-0.5 rounded bg-tertiary/10 border border-tertiary/20 font-medium">
              COMPLIANT
            </span>
          </div>
          <div>
            <div className="font-headline-sm text-headline-sm text-on-surface font-semibold mb-1">
              CCPA / CPRA Active
            </div>
            <p className="font-body-muted text-body-muted text-on-surface-variant text-xs leading-relaxed">
              Zero data broker correlation. Eliminates requirement for mandatory &quot;Do Not Sell My Personal Information&quot; modal disclosures.
            </p>
          </div>
          <div className="mt-space-sm pt-space-xs font-code-compact text-code-compact text-outline flex items-center justify-between border-t border-surface-container/40">
            <span>Consumer Opt-out</span>
            <span className="text-on-surface font-medium">Auto-handled</span>
          </div>
        </div>

        {/* Card 3: Cookie-Free Ingestion */}
        <div className="bg-surface-container-low rounded-lg p-space-md flex flex-col justify-between border border-surface-container/60">
          <div className="flex items-center justify-between mb-space-sm">
            <span className="material-symbols-outlined text-secondary text-[20px]">cookie_off</span>
            <span className="font-code-compact text-code-compact text-secondary px-1.5 py-0.5 rounded bg-secondary/10 border border-secondary/20 font-medium">
              CERTIFIED
            </span>
          </div>
          <div>
            <div className="font-headline-sm text-headline-sm text-on-surface font-semibold mb-1">
              Cookie-Free Ingestion
            </div>
            <p className="font-body-muted text-body-muted text-on-surface-variant text-xs leading-relaxed">
              No third-party cookies or persistent localStorage beacons. Tracking tokens are ephemeral and tied solely to salt life-cycle.
            </p>
          </div>
          <div className="mt-space-sm pt-space-xs font-code-compact text-code-compact text-outline flex items-center justify-between border-t border-surface-container/40">
            <span>Storage Overhead</span>
            <span className="text-on-surface font-medium">0.0 bytes local</span>
          </div>
        </div>

        {/* Card 4: Cross-Site Isolation */}
        <div className="bg-surface-container-low rounded-lg p-space-md flex flex-col justify-between border border-surface-container/60">
          <div className="flex items-center justify-between mb-space-sm">
            <span className="material-symbols-outlined text-primary text-[20px]">link_off</span>
            <span className="font-code-compact text-code-compact text-primary px-1.5 py-0.5 rounded bg-primary/10 border border-primary/20 font-medium">
              ISOLATED
            </span>
          </div>
          <div>
            <div className="font-headline-sm text-headline-sm text-on-surface font-semibold mb-1">
              Cross-Site Isolation
            </div>
            <p className="font-body-muted text-body-muted text-on-surface-variant text-xs leading-relaxed">
              Daily entropy expiration guarantees zero correlation across 24h boundaries. Forensic deanonymization is computationally infeasible.
            </p>
          </div>
          <div className="mt-space-sm pt-space-xs font-code-compact text-code-compact text-outline flex items-center justify-between border-t border-surface-container/40">
            <span>Daily Entanglement</span>
            <span className="text-on-surface font-medium">0.0000%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
