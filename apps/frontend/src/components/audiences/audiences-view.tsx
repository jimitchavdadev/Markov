"use client";

import { useState, useEffect } from "react";
import { StitchSidebar } from "../stitch/sidebar";
import { StitchHeader } from "../stitch/header";
import { AudiencesHeader } from "./audiences-header";
import { AudienceListTable } from "./audience-list-table";
import { PredictiveSegmentsCard } from "./predictive-segments-card";
import { SAMPLE_AUDIENCES } from "./sample-audiences-data";

export function AudiencesView() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"audiences" | "predictive">("audiences");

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
          <AudiencesHeader
            activeTab={activeTab}
            onTabChange={setActiveTab}
            audienceCount={SAMPLE_AUDIENCES.length}
          />
          {activeTab === "audiences" && <AudienceListTable />}
          {activeTab === "predictive" && <PredictiveSegmentsCard />}
        </main>
      </div>
    </div>
  );
}
