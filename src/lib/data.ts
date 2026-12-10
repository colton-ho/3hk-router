export interface Provider {
  id: string;
  name: string;
  logo: string;
}

export interface Model {
  id: string;
  name: string;
  provider: string;
  providerId: string;
  description: string;
  contextLength: number;
  maxOutput: number;
  inputPrice: number;
  outputPrice: number;
  latency: number;
  throughput: number;
  modalities: ("text" | "image" | "audio" | "video")[];
  capabilities: string[];
  featured?: boolean;
  trending?: boolean;
  free?: boolean;
}

export interface Announcement {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  isNew?: boolean;
}

export interface ApiKey {
  id: string;
  name: string;
  key: string;
  created: string;
  lastUsed: string;
  requests: number;
}

export const providers: Provider[] = [
  { id: "openai", name: "OpenAI", logo: "🟢" },
  { id: "anthropic", name: "Anthropic", logo: "🟠" },
  { id: "google", name: "Google", logo: "🔵" },
  { id: "meta", name: "Meta", logo: "🔷" },
  { id: "mistral", name: "Mistral", logo: "🟣" },
  { id: "deepseek", name: "DeepSeek", logo: "🔴" },
  { id: "xai", name: "xAI", logo: "⚫" },
  { id: "cohere", name: "Cohere", logo: "🟡" },
  { id: "qwen", name: "Qwen", logo: "🟤" },
  { id: "3hk", name: "3 Hong Kong", logo: "3️⃣" },
];

export const models: Model[] = [
  {
    id: "anthropic/claude-opus-4",
    name: "Claude Opus 4",
    provider: "Anthropic",
    providerId: "anthropic",
    description: "Most capable Claude model for complex reasoning, coding, and agentic workflows.",
    contextLength: 200000,
    maxOutput: 32000,
    inputPrice: 15.0,
    outputPrice: 75.0,
    latency: 1.2,
    throughput: 45,
    modalities: ["text", "image"],
    capabilities: ["reasoning", "coding", "vision", "tools"],
    featured: true,
    trending: true,
  },
  {
    id: "openai/gpt-4.1",
    name: "GPT-4.1",
    provider: "OpenAI",
    providerId: "openai",
    description: "Flagship OpenAI model with strong general intelligence and multimodal support.",
    contextLength: 1047576,
    maxOutput: 32768,
    inputPrice: 2.0,
    outputPrice: 8.0,
    latency: 0.8,
    throughput: 62,
    modalities: ["text", "image"],
    capabilities: ["reasoning", "coding", "vision", "tools"],
    featured: true,
    trending: true,
  },
  {
    id: "google/gemini-2.5-pro",
    name: "Gemini 2.5 Pro",
    provider: "Google",
    providerId: "google",
    description: "Google's most capable model with 1M+ context and strong multimodal reasoning.",
    contextLength: 1048576,
    maxOutput: 65536,
    inputPrice: 1.25,
    outputPrice: 10.0,
    latency: 1.0,
    throughput: 55,
    modalities: ["text", "image", "audio", "video"],
    capabilities: ["reasoning", "coding", "vision", "tools"],
    featured: true,
  },
  {
    id: "meta-llama/llama-4-maverick",
    name: "Llama 4 Maverick",
    provider: "Meta",
    providerId: "meta",
    description: "Open-weight frontier model with excellent price-performance ratio.",
    contextLength: 1048576,
    maxOutput: 16384,
    inputPrice: 0.2,
    outputPrice: 0.6,
    latency: 0.5,
    throughput: 120,
    modalities: ["text", "image"],
    capabilities: ["reasoning", "coding", "vision"],
    trending: true,
  },
  {
    id: "deepseek/deepseek-r1",
    name: "DeepSeek R1",
    provider: "DeepSeek",
    providerId: "deepseek",
    description: "Reasoning-focused model with chain-of-thought capabilities at low cost.",
    contextLength: 128000,
    maxOutput: 8192,
    inputPrice: 0.55,
    outputPrice: 2.19,
    latency: 2.1,
    throughput: 28,
    modalities: ["text"],
    capabilities: ["reasoning", "coding"],
    trending: true,
  },
  {
    id: "mistralai/mistral-large",
    name: "Mistral Large",
    provider: "Mistral",
    providerId: "mistral",
    description: "European frontier model with strong multilingual and coding abilities.",
    contextLength: 128000,
    maxOutput: 8192,
    inputPrice: 2.0,
    outputPrice: 6.0,
    latency: 0.9,
    throughput: 48,
    modalities: ["text"],
    capabilities: ["reasoning", "coding", "tools"],
  },
  {
    id: "x-ai/grok-3",
    name: "Grok 3",
    provider: "xAI",
    providerId: "xai",
    description: "xAI's flagship model with real-time knowledge and strong reasoning.",
    contextLength: 131072,
    maxOutput: 16384,
    inputPrice: 3.0,
    outputPrice: 15.0,
    latency: 1.1,
    throughput: 42,
    modalities: ["text", "image"],
    capabilities: ["reasoning", "coding", "vision"],
  },
  {
    id: "qwen/qwen3-235b",
    name: "Qwen3 235B",
    provider: "Qwen",
    providerId: "qwen",
    description: "Massive open-weight model with competitive performance across benchmarks.",
    contextLength: 131072,
    maxOutput: 8192,
    inputPrice: 0.14,
    outputPrice: 0.6,
    latency: 1.5,
    throughput: 35,
    modalities: ["text"],
    capabilities: ["reasoning", "coding"],
  },
  {
    id: "meta-llama/llama-3.2-3b-instruct:free",
    name: "Llama 3.2 3B (Free)",
    provider: "Meta",
    providerId: "meta",
    description: "Free tier model for experimentation and lightweight tasks.",
    contextLength: 131072,
    maxOutput: 4096,
    inputPrice: 0,
    outputPrice: 0,
    latency: 0.3,
    throughput: 180,
    modalities: ["text"],
    capabilities: ["coding"],
    free: true,
    trending: true,
  },
  {
    id: "openai/gpt-4o-mini",
    name: "GPT-4o Mini",
    provider: "OpenAI",
    providerId: "openai",
    description: "Fast, affordable model for everyday tasks and high-volume applications.",
    contextLength: 128000,
    maxOutput: 16384,
    inputPrice: 0.15,
    outputPrice: 0.6,
    latency: 0.4,
    throughput: 95,
    modalities: ["text", "image"],
    capabilities: ["coding", "vision", "tools"],
  },
  {
    id: "anthropic/claude-sonnet-4",
    name: "Claude Sonnet 4",
    provider: "Anthropic",
    providerId: "anthropic",
    description: "Balanced Claude model offering strong performance at moderate cost.",
    contextLength: 200000,
    maxOutput: 64000,
    inputPrice: 3.0,
    outputPrice: 15.0,
    latency: 0.7,
    throughput: 58,
    modalities: ["text", "image"],
    capabilities: ["reasoning", "coding", "vision", "tools"],
  },
  {
    id: "google/gemini-2.5-flash",
    name: "Gemini 2.5 Flash",
    provider: "Google",
    providerId: "google",
    description: "Ultra-fast Gemini variant optimized for latency-sensitive applications.",
    contextLength: 1048576,
    maxOutput: 65536,
    inputPrice: 0.15,
    outputPrice: 0.6,
    latency: 0.3,
    throughput: 150,
    modalities: ["text", "image", "audio"],
    capabilities: ["reasoning", "coding", "vision", "tools"],
    trending: true,
  },
  {
    id: "cohere/command-r-plus",
    name: "Command R+",
    provider: "Cohere",
    providerId: "cohere",
    description: "Enterprise RAG-optimized model with strong retrieval and tool use.",
    contextLength: 128000,
    maxOutput: 4096,
    inputPrice: 2.5,
    outputPrice: 10.0,
    latency: 1.0,
    throughput: 40,
    modalities: ["text"],
    capabilities: ["reasoning", "tools"],
  },
  {
    id: "deepseek/deepseek-v3",
    name: "DeepSeek V3",
    provider: "DeepSeek",
    providerId: "deepseek",
    description: "High-performance general model with exceptional cost efficiency.",
    contextLength: 65536,
    maxOutput: 8192,
    inputPrice: 0.27,
    outputPrice: 1.1,
    latency: 0.8,
    throughput: 65,
    modalities: ["text"],
    capabilities: ["reasoning", "coding"],
  },
  {
    id: "3hk/auto",
    name: "Intelligence Route Auto",
    provider: "3 Hong Kong",
    providerId: "3hk",
    description: "Automatically selects the best model and provider for each request.",
    contextLength: 1048576,
    maxOutput: 65536,
    inputPrice: 0,
    outputPrice: 0,
    latency: 0.8,
    throughput: 80,
    modalities: ["text", "image"],
    capabilities: ["reasoning", "coding", "vision", "tools", "intelligence-route"],
    featured: true,
    trending: true,
  },
  {
    id: "3hk/nitro",
    name: "Intelligence Route Nitro",
    provider: "3 Hong Kong",
    providerId: "3hk",
    description: "Speed-optimized routing for minimal latency.",
    contextLength: 1048576,
    maxOutput: 65536,
    inputPrice: 0,
    outputPrice: 0,
    latency: 0.3,
    throughput: 150,
    modalities: ["text"],
    capabilities: ["intelligence-route"],
    trending: true,
  },
  {
    id: "3hk/floor",
    name: "Intelligence Route Floor",
    provider: "3 Hong Kong",
    providerId: "3hk",
    description: "Cost-optimized routing for lowest price per request.",
    contextLength: 1048576,
    maxOutput: 65536,
    inputPrice: 0,
    outputPrice: 0,
    latency: 1.5,
    throughput: 40,
    modalities: ["text"],
    capabilities: ["intelligence-route"],
  },
  {
    id: "3hk/secure",
    name: "Intelligence Route Secure",
    provider: "3 Hong Kong",
    providerId: "3hk",
    description: "Security-optimized routing with zero data retention.",
    contextLength: 200000,
    maxOutput: 32000,
    inputPrice: 0,
    outputPrice: 0,
    latency: 1.0,
    throughput: 50,
    modalities: ["text"],
    capabilities: ["intelligence-route"],
  },
];

export const announcements: Announcement[] = [
  {
    id: "1",
    title: "Intelligence Route: AI-Powered Model Selection",
    excerpt: "3 Hong Kong Intelligence Route — automatically route requests to the optimal model and provider.",
    date: "Jun 5, 2026",
    isNew: true,
  },
  {
    id: "2",
    title: "Provider Routing & Fallback Controls",
    excerpt: "Fine-grained provider selection, sort by price/throughput/latency, and configurable fallback policies.",
    date: "Jun 1, 2026",
    isNew: true,
  },
  {
    id: "3",
    title: "Free Tier Models Now Available",
    excerpt: "Access select models at zero cost for development and experimentation. Rate limits apply.",
    date: "May 29, 2026",
  },
];

export const stats = {
  // No real telemetry exists in this demo; these two are intentionally blank.
  monthlyTokens: "—",
  globalUsers: "—",
  providers: String(providers.length),
  models: String(models.length),
};

export const usageData = [
  { date: "May 30", requests: 1240, tokens: 2_400_000, cost: 4.82 },
  { date: "May 31", requests: 1580, tokens: 3_100_000, cost: 6.15 },
  { date: "Jun 1", requests: 2100, tokens: 4_200_000, cost: 8.40 },
  { date: "Jun 2", requests: 1890, tokens: 3_800_000, cost: 7.60 },
  { date: "Jun 3", requests: 2450, tokens: 5_100_000, cost: 10.20 },
  { date: "Jun 4", requests: 2780, tokens: 5_800_000, cost: 11.60 },
  { date: "Jun 5", requests: 1920, tokens: 3_900_000, cost: 7.80 },
];

export const mockApiKeys: ApiKey[] = [
  {
    id: "key-1",
    name: "Production",
    key: "3hk-demo-a1b2c3d4e5f6g7h8i9j0",
    created: "Apr 15, 2026",
    lastUsed: "2 hours ago",
    requests: 45_230,
  },
  {
    id: "key-2",
    name: "Development",
    key: "3hk-demo-k9l8m7n6o5p4q3r2s1t0",
    created: "May 2, 2026",
    lastUsed: "5 minutes ago",
    requests: 12_890,
  },
];

export function getModelById(id: string): Model | undefined {
  return models.find((m) => m.id === id);
}

export function getFeaturedModels(): Model[] {
  return models.filter((m) => m.featured);
}

export function searchModels(query: string, filters?: { provider?: string; free?: boolean }): Model[] {
  let result = models;
  if (filters?.provider) {
    result = result.filter((m) => m.providerId === filters.provider);
  }
  if (filters?.free) {
    result = result.filter((m) => m.free);
  }
  if (query) {
    const q = query.toLowerCase();
    result = result.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.id.toLowerCase().includes(q) ||
        m.provider.toLowerCase().includes(q) ||
        m.capabilities.some((c) => c.includes(q))
    );
  }
  return result;
}
