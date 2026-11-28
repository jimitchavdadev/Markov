"use client";

import { useState } from "react";
import { SAMPLE_SCENARIOS } from "./sample-scenarios";
import { evaluateEdgePayload, type EvalResult } from "./simulator-evaluator";

export function PayloadSimulator() {
  const [activePreset, setActivePreset] = useState<string>("order");
  const [inputText, setInputText] = useState<string>(() =>
    JSON.stringify(SAMPLE_SCENARIOS.order.input, null, 2)
  );
  const [copied, setCopied] = useState<boolean>(false);
  const [evalState, setEvalState] = useState<EvalResult>(() => ({
    statusText: SAMPLE_SCENARIOS.order.matchedText,
    icon: "check_circle",
    iconColor: "text-primary",
    outputJson: JSON.stringify(SAMPLE_SCENARIOS.order.output, null, 2),
  }));

  const selectPreset = (key: string) => {
    setActivePreset(key);
    const scenario = SAMPLE_SCENARIOS[key];
    if (scenario) {
      const formatted = JSON.stringify(scenario.input, null, 2);
      setInputText(formatted);
      setEvalState(evaluateEdgePayload(formatted));
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(evalState.outputJson);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      id="simulator-container"
      className="bg-surface-container rounded-xl p-space-md shadow-sm flex flex-col gap-space-sm border border-surface-container transition-all"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-space-xs">
          <span className="material-symbols-outlined text-tertiary text-[18px]">
            biotech
          </span>
          <span className="font-headline-sm text-headline-sm text-on-surface font-semibold">
            Dry-Run Payload Simulator
          </span>
        </div>
        <span className="font-code-compact text-code-compact text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded font-medium">
          Client-Safe Engine
        </span>
      </div>

      <p className="font-body-muted text-body-muted text-on-surface-variant text-xs">
        Dispatch synthetic event JSON to dry-run trigger matches, evaluate hash masks, and inspect exact outbound edge payloads.
      </p>

      {/* Preset Selector */}
      <div className="flex flex-wrap items-center gap-space-xs mt-space-xs">
        {Object.entries(SAMPLE_SCENARIOS).map(([key, item]) => (
          <button
            key={key}
            type="button"
            onClick={() => selectPreset(key)}
            className={`px-space-sm py-1 rounded font-code-compact text-code-compact text-xs transition-colors border ${
              activePreset === key
                ? "bg-secondary-container text-on-secondary-container border-secondary/40 font-semibold"
                : "bg-surface-container-high hover:bg-surface-container-highest text-on-surface border-surface-container"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Two-Column Execution Console */}
      <div className="grid grid-cols-1 2xl:grid-cols-2 gap-space-sm mt-space-xs">
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between text-on-surface-variant font-code-compact text-code-compact text-xs">
            <span>Inbound Raw Client Event (Zero-Bloat JSON)</span>
            <button
              type="button"
              onClick={() => setEvalState(evaluateEdgePayload(inputText))}
              className="text-primary hover:underline flex items-center gap-0.5 font-medium"
            >
              <span className="material-symbols-outlined text-[12px]">play_arrow</span>
              Run Edge Eval
            </button>
          </div>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="w-full h-44 bg-surface-container-lowest border border-surface-container-high rounded-lg p-2 font-mono text-xs text-on-surface font-normal focus:outline-none focus:ring-1 focus:ring-primary resize-none"
            spellCheck={false}
          />
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between text-on-surface-variant font-code-compact text-code-compact text-xs">
            <span>Transformed Edge Payload (Client-Hashed PII Masked)</span>
            <button
              type="button"
              onClick={copyToClipboard}
              className="text-on-surface-variant hover:text-on-surface flex items-center gap-0.5 text-xs transition-colors"
            >
              <span className="material-symbols-outlined text-[12px]">
                {copied ? "check" : "content_copy"}
              </span>
              <span>{copied ? "Copied!" : "Copy"}</span>
            </button>
          </div>
          <div className="relative w-full h-44 bg-surface-container-lowest border border-surface-container-high rounded-lg p-2 font-mono text-xs text-on-surface overflow-auto">
            <div className="mb-1 text-[11px] flex items-center gap-1 font-sans">
              <span className={`material-symbols-outlined text-[13px] ${evalState.iconColor}`}>
                {evalState.icon}
              </span>
              <span className={`${evalState.iconColor} font-semibold`}>
                {evalState.statusText}
              </span>
            </div>
            <pre className="text-on-surface">
              <code>{evalState.outputJson}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
