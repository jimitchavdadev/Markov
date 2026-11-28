import type { FC } from "react";
import { Badge } from "./badge";
import type { EventItem } from "./types";

export interface EventRowProps {
  event: EventItem;
  className?: string;
}

export const EventRow: FC<EventRowProps> = ({ event, className = "" }) => {
  const shortTime = new Date(event.timestamp).toLocaleTimeString();
  const shortHash = event.anonIpHash.slice(0, 10);

  return (
    <tr className={`border-b border-slate-800/60 hover:bg-slate-900/50 transition-colors text-xs font-mono ${className}`}>
      <td className="py-2.5 px-4 text-slate-400">{shortTime}</td>
      <td className="py-2.5 px-4">
        <Badge variant="primary">{event.eventName}</Badge>
      </td>
      <td className="py-2.5 px-4 text-slate-300 font-sans">{event.siteId}</td>
      <td className="py-2.5 px-4 text-slate-500">{shortHash}…</td>
      <td className="py-2.5 px-4 text-slate-400 font-sans max-w-xs truncate">
        {event.payload ? JSON.stringify(event.payload) : "—"}
      </td>
    </tr>
  );
};
