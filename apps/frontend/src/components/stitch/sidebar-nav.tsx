"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function SidebarNav() {
  const pathname = usePathname();

  const navClass = (path: string) =>
    pathname === path
      ? "flex items-center gap-space-sm px-space-sm py-1.5 rounded transition-all bg-surface-container-high text-primary font-body-emphasis border border-primary/20"
      : "flex items-center gap-space-sm px-space-sm py-1.5 rounded text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all";

  return (
    <div className="p-space-sm flex flex-col gap-space-sm">
      <div>
        <span className="px-space-sm font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider block mb-space-xs">
          GA4 &amp; Looker BI Suite
        </span>
        <nav className="flex flex-col gap-0.5">
          <Link href="/" className={navClass("/")}>
            <span className="material-symbols-outlined text-[18px]">stream</span>
            <span className="font-body-default text-body-default">Real-Time Ingestion</span>
          </Link>
          <Link href="/looker" className={navClass("/looker")}>
            <span className="material-symbols-outlined text-[18px]">dashboard_customize</span>
            <span className="font-body-default text-body-default">Looker BI &amp; AI Studio</span>
          </Link>
          <Link href="/reports" className={navClass("/reports")}>
            <span className="material-symbols-outlined text-[18px]">analytics</span>
            <span className="font-body-default text-body-default">Lifecycle Reports</span>
          </Link>
          <Link href="/explore" className={navClass("/explore")}>
            <span className="material-symbols-outlined text-[18px]">explore</span>
            <span className="font-body-default text-body-default">Explorations Studio</span>
          </Link>
          <Link href="/attribution" className={navClass("/attribution")}>
            <span className="material-symbols-outlined text-[18px]">compare_arrows</span>
            <span className="font-body-default text-body-default">Multi-Touch Attribution</span>
          </Link>
          <Link href="/audiences" className={navClass("/audiences")}>
            <span className="material-symbols-outlined text-[18px]">groups</span>
            <span className="font-body-default text-body-default">Audiences &amp; Predictive ML</span>
          </Link>
        </nav>
      </div>

      <div>
        <span className="px-space-sm font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider block mb-space-xs">
          Tag Engine &amp; Contracts
        </span>
        <nav className="flex flex-col gap-0.5">
          <Link href="/events" className={navClass("/events")}>
            <span className="material-symbols-outlined text-[18px]">schema</span>
            <span className="font-body-default text-body-default">Zod Event Contracts</span>
          </Link>
          <Link href="/tags" className={navClass("/tags")}>
            <span className="material-symbols-outlined text-[18px]">dynamic_form</span>
            <span className="font-body-default text-body-default">Server-Side Tag Rules</span>
          </Link>
        </nav>
      </div>

      <div>
        <span className="px-space-sm font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider block mb-space-xs">
          Developer QA &amp; Health
        </span>
        <nav className="flex flex-col gap-0.5">
          <Link href="/debugview" className={navClass("/debugview")}>
            <span className="material-symbols-outlined text-[18px]">bug_report</span>
            <span className="font-body-default text-body-default">Live DebugView</span>
          </Link>
          <Link href="/health" className={navClass("/health")}>
            <span className="material-symbols-outlined text-[18px]">lock_reset</span>
            <span className="font-body-default text-body-default">Privacy &amp; Multi-TB Storage</span>
          </Link>
        </nav>
      </div>
    </div>
  );
}
