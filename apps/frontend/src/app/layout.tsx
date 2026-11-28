import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Navbar } from "../components/navbar";
import { fetchHealth } from "../lib/api-client";

export const metadata: Metadata = {
  title: "Markov Studio — Analytics & Tag Management",
  description: "Hyperfast, secure GA4 and GTM self-hosted alternative",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const health = await fetchHealth();
  const status = health.status === "online" ? "online" : "offline";

  return (
    <html lang="en" className="dark">
      <body className="bg-[#090d16] text-slate-100 min-h-screen flex flex-col antialiased">
        <Navbar status={status} />
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
          {children}
        </main>
        <footer className="border-t border-slate-800/80 px-4 py-6 text-center text-xs text-slate-500">
          Markov — Zero-PII, Cryptographically Salted IP Analytics & Edge Tag Engine.
        </footer>
      </body>
    </html>
  );
}
