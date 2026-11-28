"use client";

import { useState, useEffect, useMemo } from "react";
import { StitchSidebar } from "../stitch/sidebar";
import { StitchHeader } from "../stitch/header";
import { ContractsHeader } from "./contracts-header";
import { ContractsKpi } from "./contracts-kpi";
import { ContractBrowser } from "./contract-browser";
import { SchemaInspector } from "./schema-inspector";
import { PipelineStages } from "./pipeline-stages";
import { PipelineConfigCard } from "./pipeline-config-card";
import { PipelineSandbox } from "./pipeline-sandbox";
import { SAMPLE_CONTRACTS } from "./sample-contracts";

export function ContractsView() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedContractId, setSelectedContractId] = useState("OrderCompleted");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const themeParam = params.get("theme");
      if (themeParam === "light") {
        document.documentElement.classList.remove("dark");
      } else if (themeParam === "dark") {
        document.documentElement.classList.add("dark");
      }
    }
  }, []);

  const selectedContract = useMemo(() => {
    return (
      SAMPLE_CONTRACTS.find((c) => c.id === selectedContractId) ||
      SAMPLE_CONTRACTS[0]
    );
  }, [selectedContractId]);

  return (
    <div className="bg-surface font-body-default text-body-default text-on-surface antialiased min-h-screen">
      <StitchSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <div className="md:ml-72 flex flex-col min-h-screen">
        <StitchHeader
          isStreamRunning={true}
          velocity={24850}
          onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
        />
        <main className="mt-14 p-space-sm md:p-space-md bg-surface flex flex-col gap-space-md max-w-full overflow-hidden">
          {/* Top Banner / GitOps Persona Bar */}
          <ContractsHeader />

          {/* SECTION 1: Event Contracts & Schema Registry */}
          <section className="flex flex-col gap-space-md mb-space-md">
            <ContractsKpi />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md items-start">
              <ContractBrowser
                contracts={SAMPLE_CONTRACTS}
                selectedId={selectedContract.id}
                onSelect={setSelectedContractId}
              />
              <SchemaInspector contract={selectedContract} />
            </div>
          </section>

          {/* SECTION 2: Composable Client-Side Middleware Pipeline */}
          <section className="flex flex-col gap-space-md">
            <div className="flex flex-wrap items-end justify-between gap-space-md">
              <div>
                <div className="flex items-center gap-space-xs mb-1">
                  <span className="font-label-caps text-label-caps text-primary uppercase tracking-wider">
                    Client Pipeline Topology
                  </span>
                  <span className="font-code-compact text-code-compact text-on-surface-variant">
                    • BROWSER DISPATCH CYCLE
                  </span>
                </div>
                <h2 className="font-headline-md text-headline-md text-on-surface tracking-tight font-semibold">
                  Composable Client-Side Middleware Pipeline
                </h2>
                <p className="font-body-muted text-body-muted text-on-surface-variant">
                  Interactive execution chain intercepting raw user interaction before outbound beacon leaves thread memory.
                </p>
              </div>
              <div className="flex items-center gap-space-xs">
                <span className="font-code-compact text-code-compact text-on-surface-variant">
                  Pipeline execution budget:
                </span>
                <span className="font-code-compact text-code-compact text-primary bg-surface-container px-space-xs py-0.5 rounded font-bold border border-surface-container">
                  &lt; 0.42ms
                </span>
              </div>
            </div>

            <PipelineStages />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md items-start">
              <PipelineConfigCard />
              <PipelineSandbox />
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
