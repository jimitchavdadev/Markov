"use client";

import { SidebarNav } from "./sidebar-nav";
import { SidebarEngineBox } from "./sidebar-engine-box";

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function StitchSidebar({ isOpen = false, onClose }: SidebarProps) {
  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm"
        />
      )}
      <aside
        className={`fixed left-0 top-0 h-full w-72 bg-surface-container-lowest z-50 flex flex-col justify-between shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-r border-surface-container transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="flex flex-col flex-1 overflow-y-auto">
          <div className="h-14 px-margin flex items-center justify-between bg-surface-container-low border-b border-surface-container">
            <div className="flex items-center gap-space-sm">
              <div className="w-8 h-8 rounded bg-gradient-to-tr from-primary to-tertiary flex items-center justify-center font-bold text-on-primary">
                ⚡
              </div>
              <div className="flex flex-col">
                <span className="font-headline-sm text-headline-sm text-on-surface font-semibold tracking-tight">
                  Markov
                </span>
                <span className="font-code-compact text-code-compact text-primary">
                  v2.8.4-edge-hybrid
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="md:hidden text-on-surface-variant hover:text-on-surface p-1 rounded"
              type="button"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>

          <SidebarNav />
        </div>

        <SidebarEngineBox />
      </aside>
    </>
  );
}
