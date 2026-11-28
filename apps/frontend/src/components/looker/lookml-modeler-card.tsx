import { SAMPLE_LOOKML_CODE } from "./sample-looker-data";

export function LookmlModelerCard() {
  return (
    <div className="bg-surface-container-low rounded-xl p-space-md border border-surface-container shadow-sm flex flex-col gap-space-sm mb-space-md">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-2 border-b border-surface-container/60 gap-2">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-[20px]">code_blocks</span>
          <div>
            <h3 className="font-headline-sm text-sm font-semibold text-on-surface">
              LookML Semantic Modeler: <span className="font-mono text-primary">marketing_acquisition.view.lkml</span>
            </h3>
            <p className="text-[11px] text-on-surface-variant font-mono">
              Governed semantic models, dimensions, aggregate measures, and joins
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 text-[10px] font-mono">
            Syntax Validated
          </span>
          <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface text-[10px] font-mono">
            Git Branched
          </span>
        </div>
      </div>

      <div className="bg-[#0b0e14] p-4 rounded-lg border border-surface-container overflow-x-auto">
        <pre className="font-mono text-xs text-primary leading-relaxed whitespace-pre font-medium">
          {SAMPLE_LOOKML_CODE}
        </pre>
      </div>

      <div className="flex items-center justify-between text-xs text-on-surface-variant font-mono pt-2 border-t border-surface-container/60">
        <span>Mapped directly to ClickHouse OLAP schema</span>
        <button
          type="button"
          className="px-3 py-1 rounded bg-secondary-container text-on-secondary-container hover:bg-secondary/20 font-semibold text-xs transition-colors flex items-center gap-1"
        >
          <span className="material-symbols-outlined text-[14px]">commit</span>
          <span>Deploy LookML Changes</span>
        </button>
      </div>
    </div>
  );
}
