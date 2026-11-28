import { StageCard, StageArrow } from "./stage-card";

export function CryptoPipelineStages() {
  return (
    <div className="flex flex-col gap-space-md mb-space-lg">
      {/* Subsystem 01 Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm bg-surface-container-lowest p-space-md md:p-space-lg rounded-xl shadow-sm border border-surface-container">
        <div>
          <div className="flex items-center gap-space-xs mb-1">
            <span className="font-label-caps text-label-caps text-tertiary uppercase tracking-wider">
              Subsystem 01 // Ephemeral Ingress
            </span>
            <span className="px-1.5 py-0.5 rounded bg-surface-container-highest text-on-surface font-code-compact text-code-compact border border-surface-container">
              Zero-PII Wire
            </span>
          </div>
          <h2 className="font-headline-md text-headline-md text-on-surface font-semibold tracking-tight">
            Cryptographic IP Anonymization Pipeline
          </h2>
          <p className="font-body-muted text-body-muted text-on-surface-variant max-w-2xl mt-0.5 leading-relaxed">
            Client IP addresses are parsed strictly inside volatile L1 RAM registers, salted via rolling cryptographic nonces, and reduced to forward-irreversible 256-bit digests before any disk persistence.
          </p>
        </div>
        <div className="flex items-center gap-space-xs bg-surface-container-low p-1.5 rounded-lg font-code-compact text-code-compact border border-surface-container shrink-0 self-start md:self-auto">
          <span className="text-on-surface-variant px-1">Cycle Remaining:</span>
          <span className="px-space-sm py-0.5 rounded bg-surface-container-high text-tertiary font-medium font-code-default text-code-default border border-surface-container">
            21h 46m 12s
          </span>
        </div>
      </div>

      {/* 4-Stage Horizontal Pipeline Architecture Diagram */}
      <div className="bg-surface-container-low rounded-xl p-space-md md:p-space-lg shadow-sm border border-surface-container">
        <div className="flex flex-col lg:flex-row items-stretch justify-between gap-space-sm lg:gap-space-md">
          {/* Stage 1 */}
          <StageCard
            stageNumber="Stage 01"
            badgeText="RAM Only"
            badgeClass="bg-surface-container-highest text-on-surface-variant border-surface-container"
            icon="memory"
            iconColor="text-tertiary"
            title="Raw Client Header"
            description="Ingested from TCP socket buffer. Never written to WAL, temp files, or Redis backplane."
          >
            <div className="flex justify-between text-outline">
              <span>SOCKET_FD</span>
              <span className="text-tertiary font-mono">0x7ffd59</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">ADDR_SRC</span>
              <span className="text-error font-medium line-through decoration-error/50 font-mono">
                198.51.100.243
              </span>
            </div>
            <div className="text-[10px] text-primary flex items-center gap-1 mt-1 font-medium">
              <span className="material-symbols-outlined text-[12px]">verified</span>
              Auto-scrub in 0.04ms
            </div>
          </StageCard>

          <StageArrow icon="add" color="text-tertiary" />

          {/* Stage 2 */}
          <StageCard
            stageNumber="Stage 02"
            badgeText="Rotated 2h ago"
            badgeClass="bg-primary/10 text-primary border-primary/20"
            icon="vpn_key"
            iconColor="text-primary"
            title="Secret Blake3 Salt"
            description="Secure hardware entropy (RDRAND) key generator. Invalidates cross-day user linkage by design."
          >
            <div className="flex justify-between text-outline">
              <span>SALT_ID</span>
              <span className="text-primary font-mono">#salt-20250512</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">KEY_ENTROPY</span>
              <span className="text-primary font-mono truncate ml-2">d9f4a1…c88e730a</span>
            </div>
            <div className="text-[10px] text-tertiary flex items-center gap-1 mt-1 font-medium">
              <span className="material-symbols-outlined text-[12px]">schedule</span>
              Expires in 21h 46m
            </div>
          </StageCard>

          <StageArrow icon="arrow_forward" color="text-primary" />

          {/* Stage 3 */}
          <StageCard
            stageNumber="Stage 03"
            badgeText="SIMD AVX-512"
            badgeClass="bg-surface-container-highest text-on-surface border-surface-container"
            icon="calculate"
            iconColor="text-secondary"
            title="256-Bit Reduction"
            description="High-throughput cryptographic compression tree. Output space ensures 0% reverse rainbow lookups."
          >
            <div className="flex justify-between text-outline">
              <span>ALGO</span>
              <span className="text-secondary font-mono">BLAKE3-256</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">TIME_P99</span>
              <span className="text-secondary font-mono">0.0031ms / chunk</span>
            </div>
            <div className="text-[10px] text-on-surface-variant flex items-center gap-1 mt-1">
              <span className="material-symbols-outlined text-[12px] text-secondary">token</span>
              Merkle tree mode
            </div>
          </StageCard>

          <StageArrow icon="arrow_forward" color="text-primary" />

          {/* Stage 4 */}
          <StageCard
            stageNumber="Stage 04"
            badgeText="Safe for Disk"
            badgeClass="bg-primary/20 text-on-primary-container font-bold border-primary/30"
            icon="badge"
            iconColor="text-primary"
            title="Pseudo Fingerprint"
            description="Deterministic daily session clustering without PII liabilities. Zero correlation to yesterday's token."
          >
            <div className="flex justify-between text-outline">
              <span>SESSION_ID</span>
              <span className="text-primary font-mono truncate ml-1">mk_8f2190ee…44b</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">CROSS_DAY</span>
              <span className="text-primary font-mono">Impossible (0%)</span>
            </div>
            <div className="text-[10px] text-primary flex items-center gap-1 mt-1 font-medium">
              <span className="material-symbols-outlined text-[12px]">check_circle</span>
              Verified Zero-PII
            </div>
          </StageCard>
        </div>
      </div>
    </div>
  );
}
