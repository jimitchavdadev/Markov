import { SAMPLE_CONNECTORS } from "./sample-rules";

export function DestinationCatalog() {
  return (
    <div className="flex flex-col gap-space-sm">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-space-sm">
          <span className="material-symbols-outlined text-tertiary text-[20px]">
            hub
          </span>
          <h2 className="font-headline-md text-headline-md text-on-surface font-semibold">
            Destination Connectors
          </h2>
        </div>
        <span className="font-code-compact text-code-compact text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded font-medium">
          All Healthy
        </span>
      </div>

      {/* Connector Catalog List */}
      <div className="bg-surface-container rounded-xl p-space-md shadow-sm flex flex-col gap-space-sm border border-surface-container">
        {SAMPLE_CONNECTORS.map((connector) => (
          <div
            key={connector.id}
            className="p-space-sm bg-surface-container-low rounded-lg flex items-center justify-between hover:bg-surface-container-high transition-colors border border-surface-container/50"
          >
            <div className="flex items-center gap-space-sm min-w-0">
              <div
                className={`w-8 h-8 rounded-lg bg-surface-container-highest flex items-center justify-center font-code-compact font-bold shrink-0 ${connector.colorClass}`}
              >
                {connector.iconText}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-space-xs">
                  <span className="font-body-emphasis text-body-emphasis text-on-surface truncate">
                    {connector.name}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                </div>
                <div className="font-code-compact text-code-compact text-on-surface-variant truncate">
                  {connector.reqPerSec} • {connector.latencyText}
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end shrink-0 pl-2">
              <span className="font-code-compact text-code-compact text-primary font-semibold">
                {connector.statusText}
              </span>
              <span className="font-code-compact text-code-compact text-on-surface-variant text-[10px]">
                {connector.substatus}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
