"use client";

import { useState, useEffect } from "react";
import { StitchSidebar } from "../stitch/sidebar";
import { StitchHeader } from "../stitch/header";
import { AttributionHeader } from "./attribution-header";
import { ModelComparisonTable } from "./model-comparison-table";
import { ConversionPathsCard } from "./conversion-paths-card";
import { SAMPLE_CONVERSION_PATHS } from "./sample-attribution-data";

export function AttributionView() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"comparison" | "paths">("comparison");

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
          <AttributionHeader activeTab={activeTab} onTabChange={setActiveTab} />
          {activeTab === "comparison" && <ModelComparisonTable />}
          {activeTab === "paths" && <ConversionPathsCard paths={SAMPLE_CONVERSION_PATHS} />}
        </main>
      </div>
    </div>
  );
}
