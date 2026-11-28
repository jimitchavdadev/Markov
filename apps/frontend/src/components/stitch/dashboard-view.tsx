"use client";

import { useState, useEffect, useMemo } from "react";
import { StitchSidebar } from "./sidebar";
import { StitchHeader } from "./header";
import { StitchStatHighlights } from "./stat-highlights";
import { StitchThroughputChart } from "./throughput-chart";
import { StitchFilterBar } from "./filter-bar";
import { StitchIngestionTable } from "./ingestion-table";
import { StitchEventInspector } from "./event-inspector";
import { SAMPLE_EVENTS } from "./sample-data";

export function StitchDashboardView() {
  const [isStreamRunning, setIsStreamRunning] = useState(true);
  const [velocity, setVelocity] = useState(28420);
  const [filterText, setFilterText] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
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

  useEffect(() => {
    if (!isStreamRunning) return;
    const interval = setInterval(() => {
      const jitter = Math.floor(Math.random() * 800) - 400;
      setVelocity(28420 + jitter);
    }, 1000);
    return () => clearInterval(interval);
  }, [isStreamRunning]);

  const filteredEvents = useMemo(() => {
    if (!filterText.trim()) return SAMPLE_EVENTS;
    const query = filterText.toLowerCase();
    return SAMPLE_EVENTS.filter(
      (e) =>
        e.name.toLowerCase().includes(query) ||
        e.origin.toLowerCase().includes(query) ||
        e.hash.toLowerCase().includes(query) ||
        e.id.toLowerCase().includes(query)
    );
  }, [filterText]);

  const safeIndex =
    filteredEvents.length > 0 ? Math.min(selectedIndex, filteredEvents.length - 1) : 0;
  const selectedEvent = filteredEvents[safeIndex] || SAMPLE_EVENTS[0];

  return (
    <div className="bg-surface font-body-default text-body-default text-on-surface antialiased min-h-screen">
      <StitchSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <div className="md:ml-72 flex flex-col min-h-screen">
        <StitchHeader
          isStreamRunning={isStreamRunning}
          velocity={velocity}
          onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
        />
        <main className="mt-14 p-space-sm md:p-space-md bg-surface flex flex-col gap-space-md max-w-full overflow-hidden">
          <StitchStatHighlights velocity={velocity} />
          <StitchThroughputChart />
          <StitchFilterBar
            filterText={filterText}
            onFilterChange={setFilterText}
            isStreamRunning={isStreamRunning}
            onToggleStream={() => setIsStreamRunning((prev) => !prev)}
          />
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-space-md items-start">
            <StitchIngestionTable
              events={filteredEvents}
              selectedIndex={safeIndex}
              onSelect={setSelectedIndex}
            />
            <StitchEventInspector event={selectedEvent} />
          </div>
        </main>
      </div>
    </div>
  );
}
