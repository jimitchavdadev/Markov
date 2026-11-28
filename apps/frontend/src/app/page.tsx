import { MetricsCard, Card, CardHeader, CardTitle, CardContent, Button } from "@markov/ui";
import { fetchStats, fetchEvents } from "../lib/api-client";
import { EventsTable } from "../components/events-table";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function OverviewPage() {
  const stats = await fetchStats();
  const events = await fetchEvents("default-site", 5);

  const metrics = [
    {
      label: "Total Events Ingested",
      value: stats.total_events.toLocaleString(),
      change: "+100%",
      trend: "up" as const,
      description: "Aggregated in Rust collector memory buffer",
    },
    {
      label: "Storage Engine",
      value: stats.db_type.toUpperCase(),
      description: "Polyglot dynamic storage provider",
    },
    {
      label: "Buffer Queue",
      value: `${stats.buffer_queued} pending`,
      description: "Batch flushing every 500ms or 1,000 items",
    },
    {
      label: "Uptime",
      value: `${Math.floor(stats.uptime_seconds / 60)}m ${stats.uptime_seconds % 60}s`,
      description: "Collector service running on Tokio runtime",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Analytics Overview
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Real-time telemetry and tag dispatch metrics.
          </p>
        </div>
        <div className="flex gap-3">
          <Link href="/events">
            <Button variant="outline" size="sm">
              Live Stream
            </Button>
          </Link>
          <Link href="/tags">
            <Button variant="primary" size="sm">
              Manage Tags
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <MetricsCard key={m.label} item={m} />
        ))}
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Telemetry Stream</CardTitle>
            <p className="text-xs text-slate-400 mt-0.5">
              Latest 5 events processed through daily salted IP hashing
            </p>
          </div>
          <Link href="/events" className="text-xs text-blue-400 hover:underline">
            View all →
          </Link>
        </CardHeader>
        <CardContent>
          <EventsTable events={events} />
        </CardContent>
      </Card>
    </div>
  );
}
