"use client";

import { useState } from "react";
import { Button } from "@markov/ui";
import { createTag } from "../lib/api-client";
import type { TagRule } from "../lib/types";

interface TagCreatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: (tag: TagRule) => void;
  siteId?: string;
}

export function TagCreatorModal({ isOpen, onClose, onCreated, siteId = "default-site" }: TagCreatorModalProps) {
  const [name, setName] = useState("");
  const [triggerEvent, setTriggerEvent] = useState("purchase");
  const [destination, setDestination] = useState<"webhook" | "meta_capi">("webhook");
  const [endpointUrl, setEndpointUrl] = useState("https://api.example.com/hooks/events");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const success = await createTag({
        name,
        site_id: siteId,
        trigger_event: triggerEvent,
        destination,
        endpoint_url: destination === "webhook" ? endpointUrl : undefined,
        enabled: true,
      });

      if (success) {
        onCreated({
          id: `tag_${Date.now()}`,
          name,
          site_id: siteId,
          trigger_event: triggerEvent,
          destination,
          endpoint_url: destination === "webhook" ? endpointUrl : undefined,
          enabled: true,
        });
        onClose();
      } else {
        setErrorMsg("Failed to save tag. Ensure backend collector is reachable.");
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Unexpected connection error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-2xl my-auto">
        <h3 className="text-lg font-semibold text-white">Create Server-Side Tag</h3>
        <p className="text-xs text-slate-400 mt-1">
          Dispatches zero-overhead server triggers when incoming events match.
        </p>

        {errorMsg && (
          <div className="mt-3 p-2.5 rounded bg-rose-950/80 border border-rose-800 text-rose-300 text-xs">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs font-medium">
          <div>
            <label className="block text-slate-300 mb-1">Tag Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Meta Purchase Pixel or Slack Alert"
              className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-slate-200"
              required
            />
          </div>

          <div>
            <label className="block text-slate-300 mb-1">Trigger Event</label>
            <input
              type="text"
              value={triggerEvent}
              onChange={(e) => setTriggerEvent(e.target.value)}
              placeholder="e.g. purchase, click, page_view, signup"
              className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-slate-200 font-mono"
              required
            />
          </div>

          <div>
            <label className="block text-slate-300 mb-1">Destination</label>
            <select
              value={destination}
              onChange={(e) => setDestination(e.target.value as any)}
              className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-slate-200"
            >
              <option value="webhook">Outbound Webhook (HTTP POST)</option>
              <option value="meta_capi">Meta Conversions API (CAPI)</option>
            </select>
          </div>

          {destination === "webhook" && (
            <div>
              <label className="block text-slate-300 mb-1">Target Endpoint URL</label>
              <input
                type="url"
                value={endpointUrl}
                onChange={(e) => setEndpointUrl(e.target.value)}
                placeholder="https://..."
                className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-slate-200 font-mono"
                required
              />
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
            <Button type="button" variant="ghost" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm" disabled={submitting}>
              {submitting ? "Saving..." : "Create Tag"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
