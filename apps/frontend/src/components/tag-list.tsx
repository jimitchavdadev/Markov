import { Card, CardHeader, CardTitle, CardContent, Badge } from "@markov/ui";
import type { TagRule } from "../lib/types";

interface TagListProps {
  tags: TagRule[];
}

export function TagList({ tags }: TagListProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {tags.map((tag) => (
        <Card key={tag.id} className="hover:border-slate-700 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>{tag.name}</CardTitle>
            <Badge variant={tag.enabled ? "success" : "neutral"}>
              {tag.enabled ? "Active" : "Disabled"}
            </Badge>
          </CardHeader>
          <CardContent className="space-y-2 text-xs">
            <div className="flex justify-between text-slate-400">
              <span>Trigger Event:</span>
              <span className="font-mono text-slate-200">{tag.trigger_event}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Destination:</span>
              <span className="font-mono text-blue-400">{tag.destination}</span>
            </div>
            {tag.endpoint_url && (
              <div className="flex justify-between text-slate-400 truncate">
                <span>Webhook URL:</span>
                <span className="font-mono text-slate-300 truncate max-w-[200px]">
                  {tag.endpoint_url}
                </span>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
