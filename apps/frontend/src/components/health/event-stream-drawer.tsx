export function EventStreamDrawer() {
  return (
    <div className="mt-space-lg bg-surface-container-low rounded-xl p-space-md shadow-sm border border-surface-container">
      <div className="flex items-center justify-between mb-space-sm flex-wrap gap-space-xs">
        <div className="flex items-center gap-space-xs font-label-caps text-label-caps text-on-surface-variant uppercase font-semibold">
          <span className="material-symbols-outlined text-[16px] text-tertiary">terminal</span>
          <span>Cryptographic &amp; Eviction Event Stream</span>
        </div>
        <div className="flex items-center gap-space-xs text-xs font-code-compact text-code-compact text-outline">
          <span>Listening on <code className="text-on-surface font-semibold">localhost:5432 / socket</code></span>
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        </div>
      </div>

      <div className="bg-surface-container-lowest p-space-sm rounded-lg font-code-compact text-code-compact text-on-surface space-y-1.5 overflow-x-auto border border-surface-container/40 text-xs">
        <div className="flex items-start gap-2">
          <span className="text-outline shrink-0 font-mono">10:48:12.002</span>
          <span className="text-tertiary font-semibold shrink-0">[BLAKE3-SALT]</span>
          <span className="text-on-surface-variant">
            Validated session entropy hash against hardware RNG seed. Zero collisions across 1,420,891 digests.
          </span>
        </div>
        <div className="flex items-start gap-2">
          <span className="text-outline shrink-0 font-mono">10:45:00.198</span>
          <span className="text-primary font-semibold shrink-0">[PARTITION-WORKER]</span>
          <span className="text-on-surface">
            Auto-created hypertable chunk <code className="text-primary font-mono font-semibold">_markov_events_2025_05_13</code>. Compression: LZ4 enabled.
          </span>
        </div>
        <div className="flex items-start gap-2">
          <span className="text-outline shrink-0 font-mono">10:30:11.442</span>
          <span className="text-secondary font-semibold shrink-0">[TTL-SWEEPER]</span>
          <span className="text-on-surface-variant">
            Evaluated 30d retention cutoff. Zero chunks eligible for eviction. Footprint steady at 418.6 MB (40.8% cap).
          </span>
        </div>
        <div className="flex items-start gap-2">
          <span className="text-outline shrink-0 font-mono">08:34:01.810</span>
          <span className="text-primary font-semibold shrink-0">[KEY-ROTATION]</span>
          <span className="text-primary">
            Daily salt rotated to <code className="font-mono font-semibold">#salt-20250512-blake3</code>. Prior salt shredded with 3-pass zeroing.
          </span>
        </div>
      </div>
    </div>
  );
}
