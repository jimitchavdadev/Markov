import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Navbar } from "../components/navbar";
import { fetchHealth } from "../lib/api-client";

export const metadata: Metadata = {
  title: "Markov Studio — Analytics & Tag Management",
  description: "Hyperfast, secure GA4 and GTM self-hosted alternative",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-surface font-body-default text-body-default text-on-surface antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
