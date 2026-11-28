import type { ActiveEngineType } from "./types";

interface EngineSwitcherCardProps {
  activeEngine: ActiveEngineType;
  onOpenModal: () => void;
}

export function EngineSwitcherCard({
  activeEngine,
  onOpenModal,
}: EngineSwitcherCardProps) {
  const isPostgres = activeEngine === "postgres";

  return (
    <div className="bg-surface-container-low rounded-xl p-space-md shadow-sm border border-surface-container">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-space-md">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-space-md w-full lg:w-auto">
          {/* Engine 1: PostgreSQL */}
          <div
            className={`p-space-sm rounded-lg flex items-center gap-space-sm border transition-all ${
              isPostgres
                ? "bg-surface-container border-primary/30 shadow-sm"
                : "bg-surface-container/60 border-surface-container opacity-70 hover:opacity-100"
            }`}
          >
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0 border border-primary/20">
              <span className="material-symbols-outlined text-[24px]">database</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-code-default text-code-default font-semibold text-on-surface">
                  PostgreSQL + SeaORM
                </span>
                <span
                  className={`px-1.5 py-0.5 rounded font-code-compact text-code-compact font-medium whitespace-nowrap ${
                    isPostgres
                      ? "bg-primary/20 text-on-primary-container border border-primary/30"
                      : "bg-surface-container-highest text-on-surface-variant border border-surface-container"
                  }`}
                >
                  {isPostgres ? "PRIMARY" : "STANDBY"}
                </span>
              </div>
              <div className="font-code-compact text-code-compact text-on-surface-variant text-xs">
                Hypertable Partitions • Timescale (1-day chunks)
              </div>
            </div>
          </div>

          <div className="hidden sm:block text-outline">
            <span className="material-symbols-outlined text-[18px]">sync_alt</span>
          </div>

          {/* Engine 2: MongoDB */}
          <div
            className={`p-space-sm rounded-lg flex items-center gap-space-sm border transition-all ${
              !isPostgres
                ? "bg-surface-container border-secondary/30 shadow-sm"
                : "bg-surface-container/60 border-surface-container opacity-70 hover:opacity-100"
            }`}
          >
            <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary shrink-0 border border-secondary/20">
              <span className="material-symbols-outlined text-[24px]">dataset</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-code-default text-code-default font-semibold text-on-surface">
                  MongoDB Driver
                </span>
                <span
                  className={`px-1.5 py-0.2 rounded font-code-compact text-code-compact font-medium ${
                    !isPostgres
                      ? "bg-secondary-container text-on-secondary-container border border-secondary/30"
                      : "bg-surface-container-highest text-on-surface-variant border border-surface-container"
                  }`}
                >
                  {!isPostgres ? "PRIMARY NO-SQL" : "STANDBY NO-SQL"}
                </span>
              </div>
              <div className="font-code-compact text-code-compact text-on-surface-variant text-xs">
                Capped Collections • WiredTiger Snappy Compression
              </div>
            </div>
          </div>
        </div>

        {/* Hot-Swap Trigger Action */}
        <div className="flex items-center gap-space-sm bg-surface-container p-1.5 rounded-lg border border-surface-container/60 self-stretch sm:self-auto justify-between sm:justify-start">
          <div className="flex flex-col text-left px-1">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase font-semibold">
              Hot-Swap Without Downtime
            </span>
            <span className="font-code-compact text-code-compact text-primary text-xs">
              Zero connection drops
            </span>
          </div>
          <button
            onClick={onOpenModal}
            className="px-space-md py-1.5 rounded bg-secondary text-on-secondary font-code-compact text-code-compact font-semibold hover:bg-secondary/90 transition-all flex items-center gap-1 shadow-sm shrink-0"
            type="button"
          >
            <span className="material-symbols-outlined text-[15px]">swap_horiz</span>
            <span>Switch Engine</span>
          </button>
        </div>
      </div>
    </div>
  );
}
