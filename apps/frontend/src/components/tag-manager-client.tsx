"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent, Badge, Button } from "@markov/ui";
import { TagCreatorModal } from "./tag-creator-modal";
import { deleteTag } from "../lib/api-client";
import type { TagRule } from "../lib/types";

interface TagManagerClientProps {
  initialTags: TagRule[];
  siteId?: string;
}

export function TagManagerClient({ initialTags, siteId = "default-site" }: TagManagerClientProps) {
  const [tags, setTags] = useState<TagRule[]>(initialTags);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    try {
      setTags((prev) =>
        prev.map((t) => (t.id === id ? { ...t, enabled: !t.enabled } : t))
      );
    } catch {
      setErrorBanner("Failed updating tag state");
    }
  };

  const handleDelete = async (tagId: string) => {
    setErrorBanner(null);
    try {
      const ok = await deleteTag(siteId, tagId);
      if (ok) {
        setTags((prev) => prev.filter((t) => t.id !== tagId));
      } else {
        setErrorBanner("Failed deleting tag from server.");
      }
    } catch (err) {
      setErrorBanner(err instanceof Error ? err.message : "Error deleting tag");
    }
  };

  const handleCreated = (newTag: TagRule) => {
    try {
      setTags((prev) => [newTag, ...prev]);
    } catch {
      // Ignored
    }
  };

  return (
    <div className="space-y-6">
      {errorBanner && (
        <div className="p-3 rounded bg-rose-950 border border-rose-800 text-rose-300 text-xs flex justify-between">
          <span>{errorBanner}</span>
          <button onClick={() => setErrorBanner(null)} className="font-bold">✕</button>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-semibold text-white">Active Server Tags ({tags.length})</h2>
          <p className="text-xs text-slate-400">
            Dispatched securely from Rust engine without browser container bloat.
          </p>
        </div>
        <Button variant="primary" size="sm" onClick={() => setIsModalOpen(true)} className="w-full sm:w-auto">
          + Create Tag
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tags.map((tag) => (
          <Card key={tag.id} className="hover:border-slate-700 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>{tag.name}</CardTitle>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleToggle(tag.id)}
                  className="cursor-pointer"
                  title="Click to toggle active state"
                >
                  <Badge variant={tag.enabled ? "success" : "neutral"}>
                    {tag.enabled ? "Active" : "Disabled"}
                  </Badge>
                </button>
                <button
                  onClick={() => handleDelete(tag.id)}
                  className="text-slate-500 hover:text-rose-400 text-xs px-1"
                  title="Delete tag"
                >
                  ✕
                </button>
              </div>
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
                  <span>Target URL:</span>
                  <span className="font-mono text-slate-300 truncate max-w-[200px]">
                    {tag.endpoint_url}
                  </span>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <TagCreatorModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreated={handleCreated}
        siteId={siteId}
      />
    </div>
  );
}
