import type { FC } from "react";
import { Badge } from "./badge";
import type { EventItem } from "./types";

export interface EventRowProps {
  event: EventItem;
  className?: string;
}

export const EventRow: FC<EventRowProps> = ({ event, className = "" }) => {
  const shortTime = event.timestamp ? new Date(event.timestamp).toLocaleTimeString() : "—";
  const shortHash = (event.anonIpHash || "anon").slice(0, 10);

  return (
    <tr className={`border-b border-slate-800/60 hover:bg-slate-900/50 transition-colors text-xs font-mono ${className}`}>
      <td className="py-2.5 px-3 sm:px-4 text-slate-400 whitespace-nowrap">{shortTime}</td>
      <td className="py-2.5 px-3 sm:px-4 whitespace-nowrap">
        <Badge variant="primary">{event.eventName}</Badge>
      </td>
      <td className="py-2.5 px-3 sm:px-4 text-slate-300 font-sans whitespace-nowrap">{event.siteId}</td>
      <td className="py-2.5 px-3 sm:px-4 text-slate-500 whitespace-nowrap">{shortHash}…</td>
      <td className="py-2.5 px-3 sm:px-4 text-slate-400 font-sans max-w-[150px] sm:max-w-xs lg:max-w-md truncate">
        {event.payload ? JSON.stringify(event.payload) : "—"}
      </td>
    </tr>
  );
};
