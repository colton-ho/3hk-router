import Link from "next/link";
import { Brain, GitBranch, Gauge, Shield } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const strategies = [
  { id: "3hk/auto", name: "Auto Intelligence", description: "Best model for each task based on complexity, latency, and cost.", icon: Brain, badge: "Recommended" },
  { id: "3hk/nitro", name: "Speed Priority", description: "Fastest provider with highest throughput.", icon: Gauge, badge: "Low latency" },
  { id: "3hk/floor", name: "Cost Priority", description: "Most affordable provider within quality thresholds.", icon: GitBranch, badge: "Best price" },
  { id: "3hk/secure", name: "Secure Route", description: "Zero data retention providers with enterprise compliance.", icon: Shield, badge: "Enterprise" },
];

export function IntelligenceRoute() {
  return (
    <section className="py-20 border-t border-border bg-accent-surface/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center mb-12">
          <Badge variant="accent" className="mb-4">New</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-gradient">Intelligence Route</span>
          </h2>
          <p className="text-muted-dark text-lg max-w-2xl mx-auto leading-relaxed">
            Let 3 Hong Kong intelligently select the optimal model and provider for every request.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {strategies.map((s) => (
            <Card key={s.id} hover>
              <div className="flex items-center justify-between mb-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-accent-surface border border-accent/20">
                  <s.icon className="h-4 w-4 text-accent" />
                </div>
                <Badge variant="outline">{s.badge}</Badge>
              </div>
              <h3 className="font-semibold mb-1">{s.name}</h3>
              <p className="text-xs font-mono text-muted mb-3">{s.id}</p>
              <p className="text-sm text-muted leading-relaxed">{s.description}</p>
            </Card>
          ))}
        </div>

        <Card>
          <h3 className="font-semibold mb-4">Try Intelligence Route</h3>
          <pre className="rounded-[10px] bg-background border border-border p-4 text-sm font-mono overflow-x-auto text-muted-dark leading-relaxed mb-3">
{`# Planned endpoint — NOT IMPLEMENTED in this demo (returns 404).
curl http://localhost:3000/api/v1/chat/completions \\
  -H "Authorization: Bearer \${THREEHK_API_KEY}" \\
  -d '{"model": "3hk/auto", "messages": [...]}'`}
          </pre>
          <p className="text-xs text-muted mb-6">Illustrative only — local demo has no chat completions endpoint.</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button asChild><Link href="/intelligence-route">Explore Intelligence Route</Link></Button>
            <Button asChild variant="outline"><Link href="/docs/routing">Routing docs</Link></Button>
          </div>
        </Card>
      </div>
    </section>
  );
}
