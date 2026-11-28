"use client";

import { useState } from "react";
import type { TelemetryEvent } from "./types";

interface EventInspectorProps {
  event: TelemetryEvent;
}

export function StitchEventInspector({ event }: EventInspectorProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(JSON.stringify(event.rawPayload, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="lg:col-span-5 flex flex-col gap-space-md">
      <div className="bg-surface-container-low p-space-md rounded shadow-sm">
        <div className="flex items-center justify-between pb-space-sm mb-space-sm border-b border-surface-container">
          <div className="flex items-center gap-space-xs">
            <span className="material-symbols-outlined text-[18px] text-tertiary">
              data_object
            </span>
            <span className="font-headline-sm text-headline-sm text-on-surface font-semibold">
              Event Inspector
            </span>
          </div>
          <span className="font-code-compact text-code-compact text-on-surface-variant font-mono">
            {event.id}
          </span>
        </div>

        {/* Ingestion Pipeline Metadata Grid */}
        <div className="grid grid-cols-2 gap-space-xs mb-space-md">
          <div className="bg-surface-container p-space-xs rounded">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase block">
              Kafka/Redpanda Broker
            </span>
            <span className="font-code-default text-code-default text-on-surface font-medium truncate block">
              {event.broker}
            </span>
          </div>
          <div className="bg-surface-container p-space-xs rounded">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase block">
              Ingest Latency
            </span>
            <span className="font-code-default text-code-default text-primary font-medium truncate block">
              {event.latency}
            </span>
          </div>
          <div className="bg-surface-container p-space-xs rounded">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase block">
              Origin Geolocation
            </span>
            <span className="font-code-default text-code-default text-on-surface font-medium truncate block">
              {event.geo}
            </span>
          </div>
          <div className="bg-surface-container p-space-xs rounded">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase block">
              Schema Validation
            </span>
            <span className="font-code-default text-code-default text-primary font-medium truncate block">
              {event.schemaValidation}
            </span>
          </div>
        </div>

        {/* Cryptographic Privacy Inspector Panel */}
        <div className="bg-surface-container p-space-sm rounded mb-space-md">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px] text-primary">
                key
              </span>
              <span className="font-label-caps text-label-caps text-primary uppercase">
                Cryptographic Salt Breakdown
              </span>
            </div>
            <span className="font-code-compact text-code-compact text-on-surface-variant">
              Zero-IP Compliant
            </span>
          </div>
          <div className="bg-surface-container-lowest p-space-xs rounded font-code-compact text-code-compact flex flex-col gap-1">
            <div className="flex items-center justify-between text-on-surface-variant">
              <span>Client Raw IP:</span>
              <span className="text-error line-through">{event.rawIp}</span>
              <span className="text-on-surface-variant">→ [Purged from RAM]</span>
            </div>
            <div className="flex items-center justify-between text-on-surface-variant">
              <span>Daily Ephemeral Salt:</span>
              <span className="text-secondary font-mono">{event.ephemeralSalt}</span>
            </div>
            <div className="flex items-center justify-between text-primary">
              <span>Derived Hash:</span>
              <span className="font-mono font-medium">{event.derivedHash}</span>
            </div>
          </div>
          <div className="mt-2 text-on-surface-variant font-code-compact text-code-compact flex items-center gap-1">
            <span className="material-symbols-outlined text-[14px] text-primary">
              check_circle
            </span>
            Guaranteed impossible to reverse engineer client IP once salt rotates in 22h.
          </div>
        </div>

        {/* Dispatched Destination Targets */}
        <div className="mb-space-md">
          <span className="font-label-caps text-label-caps text-on-surface-variant uppercase block mb-space-xs">
            Server-Side Dispatched Destinations
          </span>
          <div className="flex flex-col gap-1">
            {event.destinations.map((dest, i) => (
              <div
                key={i}
                className="flex items-center justify-between bg-surface-container px-space-sm py-1.5 rounded"
              >
                <div className="flex items-center gap-space-xs">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      dest.isFiltered ? "bg-error" : "bg-primary"
                    }`}
                  />
                  <span
                    className={`font-body-default text-body-default font-medium ${
                      dest.isFiltered ? "text-on-surface-variant" : "text-on-surface"
                    }`}
                  >
                    {dest.name}
                  </span>
                </div>
                <span
                  className={`font-code-compact text-code-compact ${
                    dest.isFiltered ? "text-error" : "text-tertiary"
                  }`}
                >
                  {dest.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Raw Event Payload Code Block */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">
              Sanitized Event Payload (JSON)
            </span>
            <button
              onClick={handleCopy}
              className="font-code-compact text-code-compact text-primary hover:text-on-surface flex items-center gap-0.5"
            >
              <span className="material-symbols-outlined text-[13px]">
                content_copy
              </span>{" "}
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <div className="bg-surface-container-lowest p-space-sm rounded overflow-x-auto max-h-72">
            <pre className="font-code-compact text-code-compact text-on-surface leading-relaxed">
              {JSON.stringify(event.rawPayload, null, 2)}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
