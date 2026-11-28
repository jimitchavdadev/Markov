"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface HeaderProps {
  isStreamRunning?: boolean;
  velocity?: number;
  onToggleSidebar?: () => void;
}

export function StitchHeader({
  isStreamRunning = true,
  velocity = 28420,
  onToggleSidebar,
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
    <header className="fixed top-0 left-0 md:left-72 right-0 h-14 bg-surface-container-lowest/90 backdrop-blur-xl z-30 flex items-center justify-between px-space-sm md:px-margin-desktop shadow-sm border-b border-surface-container">
      <div className="flex items-center gap-space-xs sm:gap-space-sm">
        <button
          onClick={onToggleSidebar}
          className="md:hidden text-on-surface-variant hover:text-on-surface p-1 rounded hover:bg-surface-container"
          type="button"
          aria-label="Toggle navigation menu"
        >
          <span className="material-symbols-outlined text-[22px]">menu</span>
        </button>

        <div className="flex items-center gap-space-xs bg-surface-container px-space-xs sm:px-space-sm py-1 rounded cursor-pointer hover:bg-surface-container-high transition-colors">
          <span className="material-symbols-outlined text-[16px] text-tertiary">dns</span>
          <span className="font-code-default text-code-default text-on-surface font-medium whitespace-nowrap">
            markov-cluster
          </span>
          <span className="font-code-compact text-code-compact text-on-surface-variant hidden lg:inline">
            (US-East)
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-space-xs bg-surface-container-low px-space-sm py-1 rounded whitespace-nowrap">
          <span
            className={`h-2 w-2 rounded-full ${
              isStreamRunning
                ? "bg-primary shadow-[0_0_12px_rgba(16,185,129,0.5)]"
                : "bg-error"
            }`}
          />
          <span className="font-code-compact text-code-compact text-on-surface hidden md:inline">
            {isStreamRunning ? "Streaming:" : "Paused:"}
          </span>
          <span className="font-code-compact text-code-compact text-primary font-semibold">
            {velocity.toLocaleString()} ev/s
          </span>
          <span className="font-code-compact text-code-compact text-on-surface-variant hidden lg:inline">•</span>
          <span className="font-code-compact text-code-compact text-tertiary hidden lg:inline">0.38ms p95</span>
        </div>
      </div>

      <div className="flex items-center gap-space-xs sm:gap-space-sm">
        <div className="hidden sm:flex items-center bg-surface-container-low p-0.5 rounded">
          <button
            onClick={() => setMode("dev")}
            className={`px-space-xs sm:px-space-sm py-1 rounded font-code-compact text-code-compact flex items-center gap-1 transition-all ${
              mode === "dev"
                ? "bg-secondary-container text-on-secondary-container"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
            type="button"
          >
            <span className="material-symbols-outlined text-[13px]">code</span>
            Dev
          </button>
          <button
            onClick={() => setMode("visual")}
            className={`px-space-xs sm:px-space-sm py-1 rounded font-code-compact text-code-compact flex items-center gap-1 transition-all ${
              mode === "visual"
                ? "bg-secondary-container text-on-secondary-container"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
            type="button"
          >
            <span className="material-symbols-outlined text-[13px]">visibility</span>
            Visual
          </button>
        </div>

        <div className="hidden 2xl:flex items-center gap-space-md">
          <div className="flex flex-col text-right">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Postgres</span>
            <span className="font-code-compact text-code-compact text-on-surface">412 MB / 1.0 GB</span>
          </div>
          <div className="flex flex-col text-right">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Blake3 Daily Salt</span>
            <span className="font-code-compact text-code-compact text-primary">Rotated 2h ago</span>
          </div>
        </div>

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
          className="flex items-center gap-space-xs bg-surface-container hover:bg-surface-container-high px-space-xs sm:px-space-sm py-1 rounded text-on-surface-variant hover:text-on-surface transition-colors"
          type="button"
        >
          <span className="material-symbols-outlined text-[16px]">search</span>
          <kbd className="hidden md:inline bg-surface-container-highest text-on-surface font-code-compact text-code-compact px-1 rounded">⌘K</kbd>
        </button>

        <Link
          className="text-on-surface-variant hover:text-on-surface transition-colors flex items-center p-1"
          href="/tags"
          title="Documentation"
        >
          <span className="material-symbols-outlined text-[20px]">menu_book</span>
        </Link>

        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-surface-container-high flex items-center justify-center font-bold text-xs text-primary ring-1 ring-surface-container-high">
          MK
        </div>
      </div>
    </header>
  );
}
