"use client";

import { useState, useEffect } from "react";
import { StitchSidebar } from "../stitch/sidebar";
import { StitchHeader } from "../stitch/header";
import { DebugHeader } from "./debug-header";
import { SecondsStreamCard } from "./seconds-stream-card";
import { ParameterInspectorCard } from "./parameter-inspector-card";
import { SAMPLE_DEBUG_DEVICES, SAMPLE_DEBUG_EVENTS } from "./sample-debug-data";

export function DebugViewComponent() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedDeviceId, setSelectedDeviceId] = useState("dev-01");
  const [selectedEventId, setSelectedEventId] = useState("evt-01");
  const [isPaused, setIsPaused] = useState(false);
  const [events, setEvents] = useState(SAMPLE_DEBUG_EVENTS);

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

  const selectedEvent = events.find((e) => e.id === selectedEventId) || events[0];

  return (
    <div className="bg-surface font-body-default text-body-default text-on-surface antialiased min-h-screen">
      <StitchSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      <div className="md:ml-72 flex flex-col min-h-screen">
        <StitchHeader
          isStreamRunning={!isPaused}
          velocity={24850}
          onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
        />
        <main className="mt-14 p-space-sm md:p-space-md bg-surface flex flex-col gap-space-md max-w-full overflow-hidden">
          <DebugHeader
            devices={SAMPLE_DEBUG_DEVICES}
            selectedDeviceId={selectedDeviceId}
            onSelectDevice={setSelectedDeviceId}
            isPaused={isPaused}
            onTogglePause={() => setIsPaused((p) => !p)}
            onClearStream={() => setEvents([])}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md">
            <div className="lg:col-span-5">
              <SecondsStreamCard
                events={events}
                selectedEventId={selectedEventId}
                onSelectEvent={setSelectedEventId}
              />
            </div>
            <div className="lg:col-span-7">
              <ParameterInspectorCard event={selectedEvent} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
