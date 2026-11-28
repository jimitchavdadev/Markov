"use client";

import { useState } from "react";
import Link from "next/link";
import { StatusPill } from "@markov/ui";

interface NavbarProps {
  status?: "online" | "offline" | "connecting";
}

export function Navbar({ status = "online" }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4 sm:gap-8">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
              ⚡ Markov
            </span>
            <span className="hidden sm:inline-block text-xs px-2 py-0.5 rounded bg-blue-950 text-blue-400 border border-blue-800">
              GA4/GTM Alternative
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-6 text-sm font-medium text-slate-300">
            <Link href="/" className="hover:text-white transition-colors">
              Overview
            </Link>
            <Link href="/events" className="hover:text-white transition-colors">
              Events Stream
            </Link>
            <Link href="/tags" className="hover:text-white transition-colors">
              Tags & Dispatchers
            </Link>
            <Link href="/health" className="hover:text-white transition-colors">
              Storage & Health
            </Link>
          </nav>
        </div>

        {/* Right Section: Status Pill & Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <StatusPill status={status} label={`Collector: ${status.toUpperCase()}`} />
          </div>
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
          >
            {mobileMenuOpen ? (
              <span className="text-xl font-bold block w-6 text-center">✕</span>
            ) : (
              <span className="text-xl font-bold block w-6 text-center">☰</span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-800 bg-slate-950/95 px-4 pt-3 pb-4 space-y-2 text-sm font-medium">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-slate-200 hover:bg-slate-800"
          >
            Overview
          </Link>
          <Link
            href="/events"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-slate-200 hover:bg-slate-800"
          >
            Events Stream
          </Link>
          <Link
            href="/tags"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-slate-200 hover:bg-slate-800"
          >
            Tags & Dispatchers
          </Link>
          <Link
            href="/health"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-md text-slate-200 hover:bg-slate-800"
          >
            Storage & Health
          </Link>
          <div className="pt-2 border-t border-slate-800/80 px-3">
            <StatusPill status={status} label={`Collector: ${status.toUpperCase()}`} />
          </div>
        </div>
      )}
    </header>
  );
}
