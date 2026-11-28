import { NextResponse } from "next/server";
import { LlmConnectorRegistry } from "@/lib/ai/llm-connector";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { prompt, provider = "groq", model = "openai/gpt-oss-120b" } = body;

    if (!prompt || typeof prompt !== "string") {
      return NextResponse.json(
        { success: false, error: "Prompt is required and must be a string." },
        { status: 400 }
      );
    }

    const llmProvider = LlmConnectorRegistry.getProvider(provider);
    const result = await llmProvider.generateLookerReport(prompt, model);

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
