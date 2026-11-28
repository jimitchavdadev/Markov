"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface HeaderProps {
  isStreamRunning?: boolean;
  velocity?: number;
}

export function StitchHeader({
  isStreamRunning = true,
  velocity = 28420,
}: HeaderProps = {}) {
  const [mode, setMode] = useState<"dev" | "visual">("dev");
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    if (typeof document !== "undefined") {
      setIsDark(document.documentElement.classList.contains("dark"));
    }
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    if (typeof document !== "undefined") {
      if (next) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
  };

  return (
    <header className="fixed top-0 left-72 right-0 h-14 bg-surface-container-lowest/90 backdrop-blur-xl z-40 flex items-center justify-between px-margin-desktop shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-b border-surface-container">
      <div className="flex items-center gap-space-md">
        <div className="flex items-center gap-space-xs bg-surface-container px-space-sm py-1 rounded cursor-pointer hover:bg-surface-container-high transition-colors">
          <span className="material-symbols-outlined text-[16px] text-tertiary">dns</span>
          <span className="font-code-default text-code-default text-on-surface font-medium">markov-prod-cluster</span>
          <span className="font-code-compact text-code-compact text-on-surface-variant">(US-East)</span>
          <span className="material-symbols-outlined text-[16px] text-on-surface-variant">expand_more</span>
        </div>

        <div className="flex items-center gap-space-xs bg-surface-container-low px-space-sm py-1 rounded">
          <span
            className={`h-2 w-2 rounded-full ${
              isStreamRunning
                ? "bg-primary shadow-[0_0_12px_rgba(16,185,129,0.5)]"
                : "bg-error"
            }`}
          />
          <span className="font-code-compact text-code-compact text-on-surface">
            {isStreamRunning ? "Streaming:" : "Paused:"}
          </span>
          <span className="font-code-compact text-code-compact text-primary font-semibold">
            {velocity.toLocaleString()} ev/s
          </span>
          <span className="font-code-compact text-code-compact text-on-surface-variant">•</span>
          <span className="font-code-compact text-code-compact text-tertiary">0.38ms p95 latency</span>
        </div>
      </div>

      <div className="flex items-center gap-space-sm">
        <div className="flex items-center bg-surface-container-low p-0.5 rounded">
          <button
            onClick={() => setMode("dev")}
            className={`px-space-sm py-1 rounded font-code-compact text-code-compact flex items-center gap-1 transition-all ${
              mode === "dev"
                ? "bg-secondary-container text-on-secondary-container"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
            type="button"
          >
            <span className="material-symbols-outlined text-[13px]">code</span>
            Dev Mode
          </button>
          <button
            onClick={() => setMode("visual")}
            className={`px-space-sm py-1 rounded font-code-compact text-code-compact flex items-center gap-1 transition-all ${
              mode === "visual"
                ? "bg-secondary-container text-on-secondary-container"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
            type="button"
          >
            <span className="material-symbols-outlined text-[13px]">visibility</span>
            Visual Tag UI
          </button>
        </div>

        <div className="hidden xl:flex items-center gap-1 px-space-sm py-0.5 rounded bg-surface-container font-code-compact text-code-compact text-on-surface-variant">
          <span className="material-symbols-outlined text-[13px] text-primary">verified</span>
          Sync: Type-Safe Schema v3.4
        </div>
      </div>

      <div className="flex items-center gap-space-md">
        <div className="hidden 2xl:flex items-center gap-space-md">
          <div className="flex flex-col text-right">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Postgres/SeaORM</span>
            <span className="font-code-compact text-code-compact text-on-surface">412 MB / 1.0 GB Cap</span>
          </div>
          <div className="flex flex-col text-right">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Blake3 Daily Salt</span>
            <span className="font-code-compact text-code-compact text-primary">Rotated 2h ago (Zero-PII)</span>
          </div>
        </div>

        <button
          className="flex items-center gap-space-sm bg-surface-container hover:bg-surface-container-high px-space-sm py-1 rounded text-on-surface-variant hover:text-on-surface transition-colors"
          type="button"
        >
          <span className="material-symbols-outlined text-[16px]">search</span>
          <span className="font-body-muted text-body-muted hidden md:inline">Search</span>
          <kbd className="bg-surface-container-highest text-on-surface font-code-compact text-code-compact px-1 rounded">⌘K</kbd>
        </button>

        <Link
          className="text-on-surface-variant hover:text-on-surface transition-colors flex items-center"
          href="/tags"
          title="Documentation"
        >
          <span className="material-symbols-outlined text-[20px]">menu_book</span>
        </Link>

        <button
          onClick={toggleTheme}
          className="text-on-surface-variant hover:text-on-surface transition-colors flex items-center p-1 rounded hover:bg-surface-container"
          title={isDark ? "Switch to Light Theme" : "Switch to Dark Theme"}
          type="button"
        >
          <span className="material-symbols-outlined text-[20px]">
            {isDark ? "light_mode" : "dark_mode"}
          </span>
        </button>

        <button
          className="relative text-on-surface-variant hover:text-on-surface transition-colors flex items-center"
          title="Notifications"
          type="button"
        >
          <span className="material-symbols-outlined text-[20px]">notifications</span>
          <span className="absolute top-0 right-0 h-1.5 w-1.5 rounded-full bg-primary ring-2 ring-surface-container-lowest animate-pulse" />
        </button>

        <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center font-bold text-xs text-primary ring-1 ring-surface-container-high">
          MK
        </div>
      </div>
    </header>
  );
}
