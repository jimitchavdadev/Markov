"use client";

import { useState } from "react";
import type { AiLookerResult } from "@/lib/ai/types";

interface NlQueryBarProps {
  onAddTile: (result: AiLookerResult) => void;
}

export function NlQueryBar({ onAddTile }: NlQueryBarProps) {
  const [prompt, setPrompt] = useState("");
  const [model, setModel] = useState("openai/gpt-oss-120b");
  const [provider, setProvider] = useState("groq");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AiLookerResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const samplePrompts = [
    "Show me top 5 acquisition channels by conversion rate with revenue > $50k",
    "Compare DDA vs Last-Click conversions across organic search",
    "Calculate 7-day retention cohorts with churn risk",
  ];

  const handleExecute = async (queryText?: string) => {
    const q = queryText || prompt;
    if (!q.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/ai/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: q, provider, model }),
      });
      const data = await res.json();
      if (!data.success) {
        throw new Error(data.error || "Failed to generate report");
      }
      setResult(data.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-surface-container-low rounded-xl p-space-md border border-surface-container shadow-sm flex flex-col gap-space-sm mb-space-md">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-[20px]">auto_awesome</span>
          <span className="font-headline-sm text-headline-sm font-semibold text-on-surface">
            Ask AI: Natural Language to Looker Explore &amp; Report
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-code-compact text-xs text-on-surface-variant">Provider:</span>
          <select
            value={provider}
            onChange={(e) => setProvider(e.target.value)}
            className="bg-surface-container border border-surface-container text-xs rounded px-2 py-1 text-on-surface font-mono outline-none"
          >
            <option value="groq">Groq (Ultra-Fast LPUs)</option>
            <option value="openai">OpenAI</option>
            <option value="ollama">Ollama (Local)</option>
          </select>
          <select
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="bg-surface-container border border-surface-container text-xs rounded px-2 py-1 text-primary font-mono outline-none"
          >
            <option value="openai/gpt-oss-120b">openai/gpt-oss-120b (120B Reasoning)</option>
            <option value="openai/gpt-oss-20b">openai/gpt-oss-20b</option>
            <option value="qwen/qwen3.8-27b">qwen/qwen3.8-27b</option>
          </select>
        </div>
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleExecute()}
          placeholder="Ask anything (e.g. 'Show me top 5 acquisition channels by conversion rate with revenue > $50k')..."
          className="flex-1 bg-surface-container px-3 py-2 rounded-lg border border-surface-container text-xs text-on-surface focus:border-primary outline-none"
        />
        <button
          type="button"
          onClick={() => handleExecute()}
          disabled={loading}
          className="px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-on-primary font-semibold text-xs transition-colors flex items-center gap-1.5 shrink-0 disabled:opacity-50"
        >
          {loading ? (
            <span className="material-symbols-outlined text-[16px] animate-spin">refresh</span>
          ) : (
            <span className="material-symbols-outlined text-[16px]">smart_toy</span>
          )}
          <span>{loading ? "Thinking..." : "Generate Analysis"}</span>
        </button>
      </div>

      <div className="flex items-center gap-1.5 flex-wrap">
        <span className="text-[10px] uppercase font-mono text-on-surface-variant font-bold mr-1">Suggestions:</span>
        {samplePrompts.map((p, i) => (
          <button
            key={i}
            type="button"
            onClick={() => {
              setPrompt(p);
              handleExecute(p);
            }}
            className="text-[11px] px-2 py-0.5 rounded bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface border border-surface-container transition-all"
          >
            {p}
          </button>
        ))}
      </div>

      {error && (
        <div className="p-2.5 rounded-lg bg-error/10 border border-error/20 text-error text-xs">
          {error}
        </div>
      )}

      {result && (
        <div className="mt-2 p-space-sm bg-surface-container/70 rounded-lg border border-surface-container flex flex-col gap-2">
          <div className="flex items-center justify-between border-b border-surface-container/60 pb-1.5">
            <span className="font-semibold text-xs text-primary font-mono flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">check_circle</span>
              {result.summary}
            </span>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-on-surface-variant font-mono">
                {result.provider} ({result.model}) • {result.duration_ms}ms
              </span>
              <button
                type="button"
                onClick={() => onAddTile(result)}
                className="px-2.5 py-1 rounded bg-secondary-container text-on-secondary-container hover:bg-secondary/20 text-[11px] font-semibold flex items-center gap-1 transition-all"
              >
                <span className="material-symbols-outlined text-[13px]">add_box</span>
                <span>Add Tile to Dashboard</span>
              </button>
            </div>
          </div>
          <p className="text-xs text-on-surface-variant leading-relaxed">{result.insights}</p>
          <div className="flex items-center gap-2 text-[10px] font-mono text-on-surface-variant flex-wrap">
            <span className="bg-surface-container px-1.5 py-0.5 rounded border border-surface-container-high">
              Explore: {result.explore}
            </span>
            <span className="bg-surface-container px-1.5 py-0.5 rounded border border-surface-container-high">
              Dimensions: {result.dimensions.join(", ")}
            </span>
            <span className="bg-surface-container px-1.5 py-0.5 rounded border border-surface-container-high">
              Measures: {result.measures.join(", ")}
            </span>
            <span className="bg-surface-container px-1.5 py-0.5 rounded border border-surface-container-high">
              Vis: {result.vis_type}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
