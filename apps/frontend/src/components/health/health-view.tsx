"use client";

import { useState, useEffect } from "react";
import { StitchSidebar } from "../stitch/sidebar";
import { StitchHeader } from "../stitch/header";
import { PrivacyStatusBar } from "./privacy-status-bar";
import { CryptoPipelineStages } from "./crypto-pipeline-stages";
import { ComplianceAndConsent } from "./compliance-and-consent";
import { StorageHeaderActions } from "./storage-header-actions";
import { EngineSwitcherCard } from "./engine-switcher-card";
import { StorageGaugeCard } from "./storage-gauge-card";
import { StorageBreakdownTtl } from "./storage-breakdown-ttl";
import { EventStreamDrawer } from "./event-stream-drawer";
import { EngineSwapModal } from "./engine-swap-modal";
import type { ActiveEngineType } from "./types";

export function HealthView() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeEngine, setActiveEngine] = useState<ActiveEngineType>("postgres");
  const [isModalOpen, setIsModalOpen] = useState(false);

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

  const handleConfirmSwap = () => {
    setActiveEngine((prev) => (prev === "postgres" ? "mongo" : "postgres"));
    setIsModalOpen(false);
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
          {/* Top Status Command Bar & Breadcrumb Matrix */}
          <PrivacyStatusBar />

          {/* Subsystem 01: Ephemeral Ingress Pipeline */}
          <CryptoPipelineStages />

          {/* Statutory Privacy Certifications & Client Consent Engine */}
          <ComplianceAndConsent />

          {/* Subsystem 02: Polyglot Persistence Layer */}
          <div className="flex flex-col gap-space-md mb-space-lg">
            <StorageHeaderActions />
            <EngineSwitcherCard
              activeEngine={activeEngine}
              onOpenModal={() => setIsModalOpen(true)}
            />
            {/* Storage Monitoring Split Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md items-start">
              <StorageGaugeCard />
              <StorageBreakdownTtl />
            </div>
          </div>

          {/* Operational Diagnostics & Event Stream Console */}
          <EventStreamDrawer />
        </main>
      </div>

      {/* Hot Engine Swap Simulation Modal */}
      <EngineSwapModal
        isOpen={isModalOpen}
        currentEngine={activeEngine}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmSwap}
      />
    </div>
  );
}
