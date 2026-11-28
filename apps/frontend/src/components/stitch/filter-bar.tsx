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
    <div className="bg-surface-container-low p-space-sm rounded mb-space-md flex flex-col xl:flex-row xl:items-center justify-between gap-space-sm shadow-sm border border-surface-container">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-xs sm:gap-space-sm flex-1">
        <div className="flex items-center bg-surface-container px-space-sm py-1 rounded flex-1 min-w-[200px] border border-surface-container">
          <span className="material-symbols-outlined text-[16px] text-on-surface-variant mr-1.5 shrink-0">
            filter_alt
          </span>
          <input
            className="bg-transparent font-code-compact text-code-compact text-on-surface placeholder:text-on-surface-variant focus:outline-none w-full"
            placeholder="Filter events, origins, or hashes..."
            type="text"
            value={filterText}
            onChange={(e) => onFilterChange(e.target.value)}
          />
        </div>
        <div className="flex items-center bg-surface-container p-0.5 rounded overflow-x-auto border border-surface-container">
          <button className="px-space-xs sm:px-space-sm py-1 rounded bg-surface-container-high text-primary font-code-compact text-code-compact flex items-center gap-1 transition-all whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            Passed ({(passedCount / 1000).toFixed(1)}k)
          </button>
          <button className="px-space-xs sm:px-space-sm py-1 rounded text-on-surface-variant hover:text-on-surface font-code-compact text-code-compact flex items-center gap-1 transition-all whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-error" />
            Dropped ({droppedCount})
          </button>
          <button className="hidden sm:flex px-space-xs sm:px-space-sm py-1 rounded text-on-surface-variant hover:text-on-surface font-code-compact text-code-compact items-center gap-1 transition-all whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
            Scrubbed PII
          </button>
        </div>
      </div>

      <div className="flex items-center gap-space-xs sm:gap-space-sm flex-wrap self-end xl:self-auto">
        <button
          onClick={onToggleStream}
          className="bg-surface-container hover:bg-surface-container-high px-space-sm py-1 rounded text-on-surface font-code-compact text-code-compact flex items-center gap-1 transition-colors whitespace-nowrap border border-surface-container"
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
          className="bg-surface-container hover:bg-surface-container-high px-space-sm py-1 rounded text-on-surface font-code-compact text-code-compact flex items-center gap-1 transition-colors whitespace-nowrap border border-surface-container"
        >
          <span className="material-symbols-outlined text-[16px] text-tertiary">
            download
          </span>
          Replay Dump
        </button>
        <button className="bg-surface-container hover:bg-surface-container-high px-space-sm py-1 rounded text-on-surface font-code-compact text-code-compact flex items-center gap-1 transition-colors whitespace-nowrap border border-surface-container">
          <span className="material-symbols-outlined text-[16px]">tune</span>
          Density
        </button>
      </div>
    </div>
  );
}
