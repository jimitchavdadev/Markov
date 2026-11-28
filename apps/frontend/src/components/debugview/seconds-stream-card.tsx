import type { DebugEvent } from "./types";

interface SecondsStreamCardProps {
  events: DebugEvent[];
  selectedEventId: string;
  onSelectEvent: (id: string) => void;
}

export function SecondsStreamCard({
  events,
  selectedEventId,
  onSelectEvent,
}: SecondsStreamCardProps) {
  return (
    <div className="bg-surface-container-low rounded-xl p-space-md border border-surface-container shadow-sm flex flex-col gap-space-sm h-full">
      <div className="flex items-center justify-between border-b border-surface-container/60 pb-2">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-[18px]">timer</span>
          <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold text-xs">
            60-Second Live Feed
          </h2>
        </div>
        <span className="font-code-compact text-[11px] text-on-surface-variant font-mono">
          Last 60 seconds
        </span>
      </div>

      <div className="flex flex-col gap-2 overflow-y-auto max-h-[520px] pr-1">
        {events.map((evt) => {
          const isSelected = evt.id === selectedEventId;
          return (
            <div
              key={evt.id}
              onClick={() => onSelectEvent(evt.id)}
              className={`flex items-center justify-between p-2.5 rounded-lg border transition-all cursor-pointer ${
                isSelected
                  ? "bg-secondary-container/30 border-secondary text-on-surface shadow-sm"
                  : "bg-surface-container/50 border-surface-container hover:border-surface-container-high hover:bg-surface-container text-on-surface-variant"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 ${
                    evt.isConversion
                      ? "bg-primary/20 text-primary border border-primary/30"
                      : "bg-surface-container-high text-on-surface-variant"
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]">
                    {evt.isConversion ? "monetization_on" : "touch_app"}
                  </span>
                </span>
                <div>
                  <div className="flex items-center gap-1.5 font-sans font-medium text-xs text-on-surface">
                    <span>{evt.name}</span>
                    {evt.isConversion && (
                      <span className="px-1.5 py-0.2 bg-primary/20 text-primary font-bold text-[9px] rounded uppercase">
                        Conversion
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-on-surface-variant font-mono">
                    {evt.timestamp}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-on-surface-variant">
                  -{evt.relativeSeconds}s
                </span>
                <span className="material-symbols-outlined text-primary text-[14px]">
                  check_circle
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
