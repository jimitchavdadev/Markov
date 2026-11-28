"use client";

interface FilterBarProps {
  filterText: string;
  onFilterChange: (text: string) => void;
  isStreamRunning: boolean;
  onToggleStream: () => void;
  passedCount?: number;
  droppedCount?: number;
}

export function StitchFilterBar({
  filterText,
  onFilterChange,
  isStreamRunning,
  onToggleStream,
  passedCount = 28420,
  droppedCount = 0,
}: FilterBarProps) {
  return (
    <div className="bg-surface-container-low px-space-md py-space-sm rounded mb-space-md flex flex-wrap items-center justify-between gap-space-sm">
      <div className="flex items-center gap-space-sm flex-1 min-w-[300px]">
        <div className="flex items-center bg-surface-container px-space-sm py-1 rounded flex-1">
          <span className="material-symbols-outlined text-[16px] text-on-surface-variant mr-1.5">
            filter_alt
          </span>
          <input
            className="bg-transparent font-code-compact text-code-compact text-on-surface placeholder:text-on-surface-variant focus:outline-none w-full"
            placeholder="Filter by event name, origin, or Blake3 hash (e.g. checkout_.*|US-East)..."
            type="text"
            value={filterText}
            onChange={(e) => onFilterChange(e.target.value)}
          />
        </div>
        <div className="flex items-center bg-surface-container p-0.5 rounded">
          <button className="px-space-sm py-1 rounded bg-surface-container-high text-primary font-code-compact text-code-compact flex items-center gap-1 transition-all">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            Passed ({(passedCount / 1000).toFixed(1)}k)
          </button>
          <button className="px-space-sm py-1 rounded text-on-surface-variant hover:text-on-surface font-code-compact text-code-compact flex items-center gap-1 transition-all">
            <span className="w-1.5 h-1.5 rounded-full bg-error" />
            Dropped ({droppedCount})
          </button>
          <button className="px-space-sm py-1 rounded text-on-surface-variant hover:text-on-surface font-code-compact text-code-compact flex items-center gap-1 transition-all">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
            Scrubbed PII (100%)
          </button>
        </div>
      </div>
      <div className="flex items-center gap-space-sm">
        <button
          onClick={onToggleStream}
          className="bg-surface-container hover:bg-surface-container-high px-space-sm py-1 rounded text-on-surface font-code-compact text-code-compact flex items-center gap-1 transition-colors"
        >
          <span
            className={`material-symbols-outlined text-[16px] ${
              isStreamRunning ? "text-primary" : "text-error"
            }`}
          >
            {isStreamRunning ? "pause" : "play_arrow"}
          </span>
          <span>{isStreamRunning ? "Pause Stream" : "Resume Stream"}</span>
        </button>
        <button
          onClick={() =>
            alert(
              "Exporting 10,000 JSON replay frames for local dry-run simulation..."
            )
          }
          className="bg-surface-container hover:bg-surface-container-high px-space-sm py-1 rounded text-on-surface font-code-compact text-code-compact flex items-center gap-1 transition-colors"
        >
          <span className="material-symbols-outlined text-[16px] text-tertiary">
            download
          </span>
          Replay Dump
        </button>
        <button className="bg-surface-container hover:bg-surface-container-high px-space-sm py-1 rounded text-on-surface font-code-compact text-code-compact flex items-center gap-1 transition-colors">
          <span className="material-symbols-outlined text-[16px]">tune</span>
          Density: Compact
        </button>
      </div>
    </div>
  );
}
