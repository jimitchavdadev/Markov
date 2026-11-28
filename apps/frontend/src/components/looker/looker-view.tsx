"use client";

import { useState, useEffect } from "react";
import { StitchSidebar } from "../stitch/sidebar";
import { StitchHeader } from "../stitch/header";
import { LookerHeader } from "./looker-header";
import { NlQueryBar } from "./nl-query-bar";
import { DynamicTileCard } from "./dynamic-tile-card";
import { LookerKpiTiles } from "./looker-kpi-tiles";
import { LookerChartsGrid } from "./looker-charts-grid";
import { LookerTableTile } from "./looker-table-tile";
import { LookmlModelerCard } from "./lookml-modeler-card";
import { SchedulesAlertsCard } from "./schedules-alerts-card";
import { DrillDownModal } from "./drill-down-modal";
import { SAMPLE_CHANNEL_DATA, SAMPLE_DRILL_RECORDS } from "./sample-looker-data";
import type { AiLookerResult } from "@/lib/ai/types";

export function LookerView() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"dashboard" | "lookml" | "alerts">("dashboard");
  const [selectedChannel, setSelectedChannel] = useState<string | null>(null);
  const [drillModal, setDrillModal] = useState({ isOpen: false, title: "" });
  const [dynamicTiles, setDynamicTiles] = useState<AiLookerResult[]>([]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const themeParam = params.get("theme");
      if (themeParam === "light") {
        document.documentElement.classList.remove("dark");
      } else if (themeParam === "dark") {
        document.documentElement.classList.add("dark");
      }
      const tabParam = params.get("tab");
      if (tabParam === "lookml" || tabParam === "alerts" || tabParam === "dashboard") {
        setActiveTab(tabParam);
      }
    }
  }, []);

  const filteredChannels = selectedChannel
    ? SAMPLE_CHANNEL_DATA.filter((c) => c.channel === selectedChannel)
    : SAMPLE_CHANNEL_DATA;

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
          <LookerHeader
            activeTab={activeTab}
            onTabChange={setActiveTab}
            activeFilterCount={selectedChannel ? 1 : 0}
            onClearFilters={() => setSelectedChannel(null)}
          />

          {activeTab === "dashboard" && (
            <>
              <NlQueryBar
                onAddTile={(res) => setDynamicTiles((prev) => [res, ...prev])}
              />

              {dynamicTiles.length > 0 && (
                <div className="flex flex-col gap-space-sm mb-space-md">
                  {dynamicTiles.map((tile, idx) => (
                    <DynamicTileCard
                      key={idx}
                      tile={tile}
                      onDismiss={() =>
                        setDynamicTiles((prev) => prev.filter((_, i) => i !== idx))
                      }
                    />
                  ))}
                </div>
              )}

              <LookerKpiTiles
                onDrillDown={(title) => setDrillModal({ isOpen: true, title })}
              />
              <LookerChartsGrid
                channelData={filteredChannels}
                selectedChannel={selectedChannel}
                onSelectChannel={(ch) =>
                  setSelectedChannel(selectedChannel === ch ? null : ch)
                }
              />
              <LookerTableTile
                channelData={filteredChannels}
                onDrillDown={(ch) => setDrillModal({ isOpen: true, title: ch })}
              />
            </>
          )}

          {activeTab === "lookml" && <LookmlModelerCard />}
          {activeTab === "alerts" && <SchedulesAlertsCard />}

          <DrillDownModal
            isOpen={drillModal.isOpen}
            onClose={() => setDrillModal({ isOpen: false, title: "" })}
            title={drillModal.title}
            records={SAMPLE_DRILL_RECORDS}
          />
        </main>
      </div>
    </div>
  );
}
