import type { FC } from "react";
import { Card, CardContent } from "./card";
import type { MetricItem } from "./types";

export interface MetricsCardProps {
  item: MetricItem;
  className?: string;
}

export const MetricsCard: FC<MetricsCardProps> = ({ item, className = "" }) => {
  const trendColor =
    item.trend === "up"
      ? "text-emerald-400"
      : item.trend === "down"
      ? "text-rose-400"
      : "text-slate-400";

  return (
    <Card className={`hover:border-slate-700 transition-colors ${className}`}>
      <CardContent>
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
            {item.label}
          </span>
          {item.change && (
            <span className={`text-xs font-semibold ${trendColor}`}>
              {item.trend === "up" ? "↑ " : item.trend === "down" ? "↓ " : ""}
              {item.change}
            </span>
          )}
        </div>
        <div className="mt-2 text-2xl font-bold tracking-tight text-white">
          {item.value}
        </div>
        {item.description && (
          <p className="mt-1 text-xs text-slate-500">{item.description}</p>
        )}
      </CardContent>
    </Card>
  );
};
