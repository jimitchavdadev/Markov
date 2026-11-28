"use client";

import { useState, useEffect } from "react";
import { StitchSidebar } from "../stitch/sidebar";
import { StitchHeader } from "../stitch/header";
import { ExploreHeader } from "./explore-header";
import { FunnelExplorationCard } from "./funnel-exploration-card";
import { FreeformExplorationCard } from "./freeform-exploration-card";
import { PathExplorationCard } from "./path-exploration-card";
import { SegmentOverlapCard } from "./segment-overlap-card";

export function ExploreView() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("funnel");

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
          {/* Header & Tabs */}
          <ExploreHeader activeTab={activeTab} onTabChange={setActiveTab} />

          {/* Active Exploration Component */}
          {activeTab === "funnel" && <FunnelExplorationCard />}
          {activeTab === "freeform" && <FreeformExplorationCard />}
          {activeTab === "path" && <PathExplorationCard />}
          {activeTab === "overlap" && <SegmentOverlapCard />}
        </main>
      </div>
    </div>
  );
}
