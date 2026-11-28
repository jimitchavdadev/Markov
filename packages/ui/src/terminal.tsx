import type { FC } from "react";

export interface TerminalLog {
  id: string;
  timestamp: string;
  level: "info" | "warn" | "error" | "success";
  message: string;
}

export interface TerminalProps {
  logs: TerminalLog[];
  title?: string;
  className?: string;
}

const levelColors: Record<TerminalLog["level"], string> = {
  info: "text-slate-400",
  warn: "text-amber-400",
  error: "text-rose-400",
  success: "text-emerald-400",
};

export const Terminal: FC<TerminalProps> = ({ logs, title = "Audit Terminal", className = "" }) => {
  return (
    <div className={`bg-slate-950 border border-slate-800 rounded-lg overflow-hidden font-mono text-xs ${className}`}>
      <div className="flex items-center justify-between px-4 py-2 bg-slate-900/90 border-b border-slate-800">
        <span className="font-semibold text-slate-300">{title}</span>
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-700 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-700 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-700 inline-block" />
        </div>
      </div>
      <div className="p-3 max-h-64 overflow-y-auto space-y-1">
        {logs.length === 0 ? (
          <div className="text-slate-600 italic">No events streamed yet...</div>
        ) : (
          logs.map((log) => (
            <div key={log.id} className="leading-relaxed">
              <span className="text-slate-600">[{log.timestamp}]</span>{" "}
              <span className={`font-medium ${levelColors[log.level]}`}>{log.message}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
