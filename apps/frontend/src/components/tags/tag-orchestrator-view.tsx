"use client";

import { useState, useEffect } from "react";
import { StitchSidebar } from "../stitch/sidebar";
import { StitchHeader } from "../stitch/header";
import { OrchestratorBanner } from "./orchestrator-banner";
import { TagMetricsBento } from "./tag-metrics-bento";
import { TriggerRulesMesh } from "./trigger-rules-mesh";
import { DestinationCatalog } from "./destination-catalog";
import { PayloadSimulator } from "./payload-simulator";

export function TagOrchestratorView() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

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

  const scrollToSimulator = () => {
    const el = document.getElementById("simulator-container");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.classList.add("ring-2", "ring-primary");
      setTimeout(() => el.classList.remove("ring-2", "ring-primary"), 1200);
    }
  };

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
          {/* Top Banner Ribbon */}
          <OrchestratorBanner onSimulateClick={scrollToSimulator} />

          {/* Bento Metric Cards */}
          <TagMetricsBento />

          {/* 12-Column Responsive Mesh & Destination Canvas */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-space-md items-start">
            {/* Left 7 Columns: Trigger Rules Mesh */}
            <TriggerRulesMesh />

            {/* Right 5 Columns: Destination Connectors & Dry-Run Simulator */}
            <div className="xl:col-span-5 flex flex-col gap-space-md">
              <DestinationCatalog />
              <PayloadSimulator />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
