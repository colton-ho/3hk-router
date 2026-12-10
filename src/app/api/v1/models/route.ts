import { NextResponse } from "next/server";
import { models } from "@/lib/data";

// Stable snapshot timestamp: the sample data never changes, so `created` must not either.
const DATA_SNAPSHOT = "2026-06-05T00:00:00Z";
const CREATED_AT = Math.floor(new Date(DATA_SNAPSHOT).getTime() / 1000);

export async function GET() {
  const data = models.map((m) => ({
    id: m.id,
    name: m.name,
    provider: m.provider,
    created: CREATED_AT,
    description: m.description,
    context_length: m.contextLength,
    architecture: {
      modality: m.modalities.join(" + "),
      input_modalities: m.modalities,
      output_modalities: ["text"],
    },
    pricing: {
      prompt: m.inputPrice.toString(),
      completion: m.outputPrice.toString(),
    },
    top_provider: {
      context_length: m.contextLength,
      max_completion_tokens: m.maxOutput,
      is_moderated: false,
    },
    per_request_limits: null,
    supported_parameters: ["temperature", "max_tokens", "stream", "tools"],
  }));

  return NextResponse.json({ data });
}
