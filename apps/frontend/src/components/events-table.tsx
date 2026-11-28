import { EventRow, type EventItem } from "@markov/ui";
import type { StoredEvent } from "../lib/types";

interface EventsTableProps {
  events: StoredEvent[];
  emptyMessage?: string;
}

export function EventsTable({ events, emptyMessage = "No events recorded yet." }: EventsTableProps) {
  const items: EventItem[] = events.map((e) => ({
    id: e.id,
    eventName: e.event_name,
    siteId: e.site_id,
    timestamp: e.timestamp,
    anonIpHash: e.anon_ip_hash || (e as any).anonymous_id || "anonymous",
    payload: e.payload || (e as any).properties || {},
  }));

  if (items.length === 0) {
    return (
      <div className="p-8 text-center text-slate-500 bg-slate-900/40 rounded-lg border border-slate-800">
        <p className="text-sm">{emptyMessage}</p>
        <p className="text-xs text-slate-600 mt-1">
          Send events using <code>@markov/sdk</code> or the test dummy site.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-900/50">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-800 bg-slate-950/60 text-slate-400 text-xs font-mono uppercase">
            <th className="py-3 px-4">Time</th>
            <th className="py-3 px-4">Event</th>
            <th className="py-3 px-4">Site ID</th>
            <th className="py-3 px-4">Salted IP Hash</th>
            <th className="py-3 px-4">Payload Attributes</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <EventRow key={item.id} event={item} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
