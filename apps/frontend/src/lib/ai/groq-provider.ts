import type { LlmProvider, AiLookerResult } from "./types";
import { LOOKML_SYSTEM_PROMPT } from "./semantic-prompt";

export class GroqProvider implements LlmProvider {
  name = "groq";

  async generateLookerReport(
    prompt: string,
    model = "openai/gpt-oss-120b"
  ): Promise<AiLookerResult> {
    const startTime = Date.now();
    const apiKey = process.env.GROQ_API_KEY || "";

    if (!apiKey) {
      throw new Error("GROQ_API_KEY is not configured in the environment.");
    }

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: LOOKML_SYSTEM_PROMPT },
          { role: "user", content: prompt },
        ],
        temperature: 0.2,
        max_completion_tokens: 2048,
        response_format: { type: "json_object" },
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Groq API Error (${response.status}): ${errText}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "{}";
    const rawReasoning = data.choices?.[0]?.message?.reasoning || undefined;
    const parsed = JSON.parse(content);
    const durationMs = Date.now() - startTime;

    return {
      summary: parsed.summary || "Ad-Hoc Looker Analysis",
      explore: parsed.explore || "marketing_acquisition",
      dimensions: parsed.dimensions || ["acquisition_channel"],
      measures: parsed.measures || ["total_revenue"],
      filters: parsed.filters || {},
      table_calculations: parsed.table_calculations || [],
      vis_type: parsed.vis_type || "bar",
      insights: parsed.insights || "Analysis generated from real-time Markov event data.",
      raw_reasoning: rawReasoning,
      provider: "groq",
      model,
      duration_ms: durationMs,
    };
  }
}
