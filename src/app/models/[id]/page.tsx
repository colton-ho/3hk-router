import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Zap, Clock, Layers } from "lucide-react";
import { getModelById, models } from "@/lib/data";
import { formatPrice, formatTokens } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Props {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return models.map((m) => ({ id: m.id }));
}

export default async function ModelDetailPage({ params }: Props) {
  const { id } = await params;

  // Malformed percent-encoding would otherwise throw and turn into a 500.
  let decodedId: string;
  try {
    decodedId = decodeURIComponent(id);
  } catch {
    notFound();
  }

  const model = getModelById(decodedId);
  if (!model) notFound();

  const codeExample = `# Planned endpoint — NOT IMPLEMENTED in this demo (returns 404).
curl http://localhost:3000/api/v1/chat/completions \\
  -H "Authorization: Bearer \${THREEHK_API_KEY}" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "${model.id}",
    "messages": [
      {"role": "user", "content": "Hello!"}
    ]
  }'`;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
      <Link
        href="/models"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground mb-8 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to models
      </Link>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div>
            <div className="flex items-center gap-3 mb-3 flex-wrap">
              <h1 className="text-4xl font-bold">{model.name}</h1>
              {model.free && <Badge variant="success">Free</Badge>}
              {model.trending && <Badge variant="accent">Trending</Badge>}
            </div>
            <p className="font-mono text-sm text-muted mb-4">{model.id}</p>
            <p className="text-muted leading-relaxed">{model.description}</p>
          </div>

          <Card>
            <h2 className="font-semibold mb-4">Capabilities</h2>
            <div className="flex flex-wrap gap-2">
              {model.capabilities.map((cap) => (
                <Badge key={cap} variant="accent">{cap}</Badge>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {model.modalities.map((mod) => (
                <Badge key={mod} variant="outline">{mod}</Badge>
              ))}
            </div>
          </Card>

          <Card>
            <h2 className="font-semibold mb-4">Quick Start</h2>
            <p className="text-xs text-muted mb-3">Illustrative only — chat completions is not implemented in this demo.</p>
            <pre className="rounded-lg bg-background border border-border p-4 text-sm font-mono overflow-x-auto text-muted leading-relaxed">
              {codeExample}
            </pre>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <p className="text-sm text-muted mb-1">Provider</p>
            <p className="font-semibold text-lg">{model.provider}</p>
          </Card>

          <Card>
            <h3 className="font-semibold mb-4">Pricing</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted">Input</span>
                <span className="font-medium">{formatPrice(model.inputPrice)} / 1M tokens</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted">Output</span>
                <span className="font-medium">{formatPrice(model.outputPrice)} / 1M tokens</span>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="font-semibold mb-4">Performance</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-muted" />
                <div>
                  <p className="text-sm text-muted">Latency (TTFT)</p>
                  <p className="font-medium">{model.latency}s</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Zap className="h-4 w-4 text-muted" />
                <div>
                  <p className="text-sm text-muted">Throughput</p>
                  <p className="font-medium">{model.throughput} tokens/sec</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Layers className="h-4 w-4 text-muted" />
                <div>
                  <p className="text-sm text-muted">Context length</p>
                  <p className="font-medium">{formatTokens(model.contextLength)} tokens</p>
                </div>
              </div>
            </div>
          </Card>

          <Button asChild className="w-full">
            <Link href="/signup">Get API Key</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
