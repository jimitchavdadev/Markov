"use client";

import { useState, useEffect } from "react";
import { StitchSidebar } from "../stitch/sidebar";
import { StitchHeader } from "../stitch/header";
import { ReportsHeader } from "./reports-header";
import { ReportsKpiBento } from "./reports-kpi-bento";
import { AcquisitionTable } from "./acquisition-table";
import { EngagementTable } from "./engagement-table";
import { MonetizationTable } from "./monetization-table";
import { RetentionCohortGrid } from "./retention-cohort-grid";
import { TechDemographicsCard } from "./tech-demographics-card";

export function ReportsView() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("acquisition");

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
          <ReportsHeader activeTab={activeTab} onTabChange={setActiveTab} />

          {/* Core KPIs Bento */}
          <ReportsKpiBento />

          {/* Active Tab View */}
          {activeTab === "acquisition" && <AcquisitionTable />}
          {activeTab === "engagement" && <EngagementTable />}
          {activeTab === "monetization" && <MonetizationTable />}
          {activeTab === "retention" && <RetentionCohortGrid />}
          {activeTab === "tech" && <TechDemographicsCard />}
        </main>
      </div>
    </div>
  );
}
