"use client";

import { useState } from "react";
import type { PipelineSimulationResult } from "./types";
import { SimulationConsole } from "./simulation-console";

const INITIAL_DIRTY_PAYLOAD = `{
  "event": "OrderCompleted",
  "order_id": "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
  "customer_id_salted": "d2c7104b2a48be138a086057a627fe56d8174fb014e7a2503233267d30777e38",
  "revenue": 299.00,
  "currency": "USD",
  "items": [{ "sku": "NX-PRO-MAX", "unit_price": 299.00, "qty": 1 }],
  "attribution_source": "partner_edge",
  "user_email": "alice.growth@enterprise.com",
  "card_number_leak": "4532-8921-9981-1209",
  "bearer_token": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9"
}`;

export function PipelineSandbox() {
  const [inputJson, setInputJson] = useState(INITIAL_DIRTY_PAYLOAD);
  const [dntEnabled, setDntEnabled] = useState(false);
  const [simResult, setSimResult] = useState<PipelineSimulationResult | null>(null);

  const runSimulation = () => {
    try {
      const parsed = JSON.parse(inputJson);
      if (dntEnabled) {
        setSimResult({
          status: "blocked",
          statusText: "Blocked by Consent Guard",
          dntBlocked: true,
          redactedKeys: [],
          originalBytes: new Blob([inputJson]).size,
          cleanBytes: 0,
          compressedBytes: 0,
          cleanPayload: {},
          durationMs: 0.12,
        });
        return;
      }

      const redactedKeys: string[] = [];
      const clean = { ...parsed };
      const sensitiveKeys = ["email", "card", "bearer", "token", "phone", "ssn", "secret"];

      Object.keys(clean).forEach((k) => {
        if (sensitiveKeys.some((s) => k.toLowerCase().includes(s))) {
          redactedKeys.push(k);
          delete clean[k];
        }
      });

      const origBytes = new Blob([inputJson]).size;
      const cleanJson = JSON.stringify(clean, null, 2);
      const cleanBytes = new Blob([cleanJson]).size;
      const compressedBytes = Math.round(cleanBytes * 0.32);

      setSimResult({
        status: "success",
        statusText: "200 OK • Dispatched",
        dntBlocked: false,
        redactedKeys,
        originalBytes: origBytes,
        cleanBytes,
        compressedBytes,
        cleanPayload: clean,
        durationMs: 0.28,
      });
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Invalid JSON";
      setSimResult({
        status: "error",
        statusText: "Parse Error",
        dntBlocked: false,
        redactedKeys: [],
        originalBytes: 0,
        cleanBytes: 0,
        compressedBytes: 0,
        cleanPayload: {},
        errorMessage: msg,
        durationMs: 0.05,
      });
    }
  };

  return (
    <div className="lg:col-span-6 bg-surface-container-low rounded-lg p-space-md flex flex-col gap-space-sm shadow-sm border border-surface-container">
      <div className="flex items-center justify-between pb-space-xs">
        <div className="flex items-center gap-space-xs">
          <span className="material-symbols-outlined text-[16px] text-tertiary">play_circle</span>
          <h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
            Pipeline Sandbox Test Runner
          </h3>
        </div>
        <span className="font-label-caps text-label-caps bg-surface-container px-2 py-0.5 rounded text-on-surface-variant uppercase border border-surface-container">
          Runtime Simulator
        </span>
      </div>

      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <span className="font-code-compact text-code-compact text-on-surface-variant">
            Test Ingestion JSON Payload:
          </span>
          <button
            onClick={() => setInputJson(INITIAL_DIRTY_PAYLOAD)}
            className="text-code-compact font-code-compact text-secondary hover:underline"
            type="button"
          >
            Load Dirty Payload with PII
          </button>
        </div>
        <textarea
          className="w-full bg-surface-container-lowest text-on-surface font-code-compact text-code-compact p-space-sm rounded focus:outline-none focus:ring-1 focus:ring-primary font-mono leading-relaxed resize-none border border-surface-container text-xs"
          rows={6}
          value={inputJson}
          onChange={(e) => setInputJson(e.target.value)}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-space-sm pt-space-xs">
        <label className="flex items-center gap-1.5 cursor-pointer text-code-compact font-code-compact text-on-surface-variant select-none">
          <input
            checked={dntEnabled}
            onChange={(e) => setDntEnabled(e.target.checked)}
            className="accent-primary rounded"
            type="checkbox"
          />
          <span>Simulate DNT: 1</span>
        </label>
        <button
          onClick={runSimulation}
          className="bg-primary text-on-primary font-body-emphasis text-body-emphasis px-space-md py-1.5 rounded flex items-center gap-space-xs hover:opacity-90 shadow-sm transition-opacity"
          type="button"
        >
          <span className="material-symbols-outlined text-[16px]">play_arrow</span>
          <span>Simulate Client Payload</span>
        </button>
      </div>

      <SimulationConsole simResult={simResult} />
    </div>
  );
}
