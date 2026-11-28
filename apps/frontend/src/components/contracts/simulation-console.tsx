import type { PipelineSimulationResult } from "./types";

interface SimulationConsoleProps {
  simResult: PipelineSimulationResult | null;
}

export function SimulationConsole({ simResult }: SimulationConsoleProps) {
  return (
    <div className="mt-space-xs flex flex-col gap-1">
      <div className="flex items-center justify-between text-code-compact font-code-compact text-on-surface-variant">
        <span>Execution Interception Result:</span>
        <span
          className={`font-semibold flex items-center gap-1 ${
            simResult?.status === "blocked" || simResult?.status === "error"
              ? "text-error"
              : "text-primary"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              simResult?.status === "blocked" || simResult?.status === "error"
                ? "bg-error"
                : "bg-primary"
            }`}
          />
          {simResult ? simResult.statusText : "Ready"}
        </span>
      </div>
      <div className="bg-surface-container-lowest p-space-sm rounded font-code-compact text-code-compact text-on-surface font-mono min-h-[96px] overflow-x-auto border border-surface-container text-xs">
        {!simResult ? (
          <span className="text-on-surface-variant/60">
            // Click &quot;Simulate Client Payload&quot; to evaluate against the 4 pipeline stages...
          </span>
        ) : simResult.dntBlocked ? (
          <div className="text-error space-y-1">
            <div className="font-bold">[BLOCKED STAGE 01: Consent Guard]</div>
            <div>navigator.doNotTrack === &quot;1&quot; detected.</div>
            <div>Zero-Marketing beacon dropped prior to memory buffering. Outbound transmission aborted cleanly.</div>
          </div>
        ) : simResult.errorMessage ? (
          <div className="text-error">
            <span className="font-bold">JSON Syntax Error:</span> {simResult.errorMessage}
          </div>
        ) : (
          <div className="space-y-1">
            <div className="text-primary font-semibold">
              // Pipeline Execution Complete: {simResult.durationMs}ms execution overhead
            </div>
            <div>Stage 01 [Consent Guard]: <span className="text-primary">PASS</span> (GDPR compliant, DNT=0)</div>
            <div>
              Stage 02 [PII Scrub Engine]:{" "}
              <span className="text-tertiary">
                REDACTED {simResult.redactedKeys.length} sensitive key(s)
              </span>{" "}
              [{simResult.redactedKeys.join(", ") || "none"}]
            </div>
            <div>
              Stage 03 [zstd Compression]: Original {simResult.originalBytes}B → Clean {simResult.cleanBytes}B → Compressed ~{simResult.compressedBytes}B (
              <span className="text-primary font-semibold">68% saved</span>)
            </div>
            <div>
              Stage 04 [Beacon Transport]: Queued via <span className="text-secondary font-mono">navigator.sendBeacon()</span> to /v1/beacon
            </div>
            <div className="text-on-surface-variant mt-2">// Final Dispatched Payload Body:</div>
            <pre className="text-primary mt-1 whitespace-pre overflow-x-auto">
              {JSON.stringify(simResult.cleanPayload, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
