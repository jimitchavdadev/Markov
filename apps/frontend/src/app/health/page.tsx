import { Card, CardHeader, CardTitle, CardContent, StatusPill } from "@markov/ui";
import { fetchStats, fetchHealth } from "../../lib/api-client";

export const dynamic = "force-dynamic";

export default async function HealthPage() {
  const stats = await fetchStats();
  const health = await fetchHealth();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          System Diagnostics & Storage Retention
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Multi-engine storage retention limit (&lt; 1GB) and container health metrics.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Storage Guard Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="flex justify-between py-2 border-b border-slate-800">
              <span className="text-slate-400">Configured Storage Engine:</span>
              <span className="font-mono text-emerald-400 font-semibold">{stats.db_type.toUpperCase()}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-800">
              <span className="text-slate-400">Storage Retention Cap:</span>
              <span className="font-mono text-blue-400">1.0 GB Max Ceiling</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-800">
              <span className="text-slate-400">TTL Invalidation Policy:</span>
              <span className="text-slate-300">30-day automated rolling eviction</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-slate-400">Enforcement Strategy:</span>
              <span className="text-slate-300">Capped collection / Vacuum cleaner</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Collector Instance Health</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="flex justify-between py-2 border-b border-slate-800">
              <span className="text-slate-400">Service Status:</span>
              <StatusPill status={health.status === "online" ? "online" : "offline"} />
            </div>
            <div className="flex justify-between py-2 border-b border-slate-800">
              <span className="text-slate-400">Backend Authority:</span>
              <span className="font-mono text-slate-300">{health.service} v{health.version}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-800">
              <span className="text-slate-400">IP Privacy Protection:</span>
              <span className="text-emerald-400">Daily Salted Blake3 Hashing (Zero PII)</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-slate-400">Client Tracking SDK:</span>
              <span className="text-blue-400">&lt; 3KB Zero-Overhead Beacon</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
