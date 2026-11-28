import Link from "next/link";
import { StatusPill } from "@markov/ui";

interface NavbarProps {
  status?: "online" | "offline" | "connecting";
}

export function Navbar({ status = "online" }: NavbarProps) {
  return (
    <header className="border-b border-slate-800 bg-slate-950/70 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
              ⚡ Markov Studio
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-blue-950 text-blue-400 border border-blue-800">
              GA4/GTM Alternative
            </span>
          </Link>
          <nav className="flex items-center gap-6 text-sm font-medium text-slate-300">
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
        <div className="flex items-center gap-4">
          <StatusPill status={status} label={`Collector: ${status.toUpperCase()}`} />
        </div>
      </div>
    </header>
  );
}
