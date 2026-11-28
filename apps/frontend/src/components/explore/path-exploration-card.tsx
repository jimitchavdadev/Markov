import { SAMPLE_PATH_TREE } from "./sample-explore-data";

export function PathExplorationCard() {
  const root = SAMPLE_PATH_TREE[0];

  return (
    <div className="bg-surface-container-low rounded-xl p-space-md md:p-space-lg shadow-sm border border-surface-container flex flex-col gap-space-md">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-space-xs">
          <span className="material-symbols-outlined text-[20px] text-primary">account_tree</span>
          <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
            Path Exploration: Forward Journey Tree
          </h2>
        </div>
        <span className="font-code-compact text-code-compact text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded font-medium text-xs">
          Node Flow: Starting at /
        </span>
      </div>

      <div className="space-y-space-sm font-code-compact text-code-compact text-xs">
        {/* Step 1 Node */}
        <div className="p-space-sm bg-surface-container rounded-lg border border-primary/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-primary" />
            <span className="text-on-surface font-semibold">{root.label}</span>
          </div>
          <span className="text-primary font-bold">100% Volume</span>
        </div>

        {/* Step 2 Branches */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-sm pl-4 border-l-2 border-primary/40">
          {root.children?.map((branch) => (
            <div
              key={branch.id}
              className="p-space-sm bg-surface-container rounded-lg border border-surface-container/60 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-on-surface font-medium truncate">{branch.label}</span>
                  <span className="text-tertiary font-bold">{branch.percentage}%</span>
                </div>
                <div className="w-full bg-surface-container-low h-1.5 rounded-full overflow-hidden mt-2">
                  <div className="bg-tertiary h-full rounded-full" style={{ width: `${branch.percentage}%` }} />
                </div>
              </div>

              {branch.children && (
                <div className="mt-space-sm pt-space-xs border-t border-surface-container/40 space-y-1">
                  <span className="font-label-caps text-label-caps text-on-surface-variant uppercase text-[10px] block">
                    Next Touchpoints:
                  </span>
                  {branch.children.map((sub) => (
                    <div key={sub.id} className="flex justify-between text-[11px]">
                      <span className="text-on-surface truncate">{sub.label}</span>
                      <span className="text-primary font-medium">{sub.percentage}%</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
