import type { AiLookerResult } from "@/lib/ai/types";

interface DynamicTileCardProps {
  tile: AiLookerResult;
  onDismiss: () => void;
}

export function DynamicTileCard({ tile, onDismiss }: DynamicTileCardProps) {
  return (
    <div className="bg-surface-container-low rounded-xl p-space-md border-2 border-primary/30 shadow-md flex flex-col gap-2 relative transition-all animate-fadeIn">
      <div className="flex items-center justify-between pb-1.5 border-b border-surface-container/80">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-[18px]">
            auto_awesome
          </span>
          <h3 className="font-headline-sm text-xs font-semibold text-on-surface">
            {tile.summary}
          </h3>
          <span className="px-1.5 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-mono uppercase">
            Vis: {tile.vis_type}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-on-surface-variant font-mono">
            {tile.provider} ({tile.model}) • {tile.duration_ms}ms
          </span>
          <button
            type="button"
            onClick={onDismiss}
            className="p-1 rounded text-on-surface-variant hover:text-error transition-colors"
            title="Dismiss tile"
          >
            <span className="material-symbols-outlined text-[16px]">close</span>
          </button>
        </div>
      </div>

      <p className="text-xs text-on-surface-variant leading-relaxed">
        {tile.insights}
      </p>

      <div className="flex items-center gap-1.5 flex-wrap pt-1 font-mono text-[10px]">
        <span className="bg-surface-container px-2 py-0.5 rounded border border-surface-container-high text-on-surface">
          Explore: <strong className="text-primary">{tile.explore}</strong>
        </span>
        <span className="bg-surface-container px-2 py-0.5 rounded border border-surface-container-high text-on-surface">
          Dimensions: {tile.dimensions.join(", ")}
        </span>
        <span className="bg-surface-container px-2 py-0.5 rounded border border-surface-container-high text-on-surface">
          Measures: {tile.measures.join(", ")}
        </span>
        {tile.table_calculations.length > 0 && (
          <span className="bg-surface-container px-2 py-0.5 rounded border border-secondary/30 text-secondary">
            Calc: {tile.table_calculations.map((c) => c.name).join(", ")}
          </span>
        )}
      </div>
    </div>
  );
}
