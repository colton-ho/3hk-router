"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Brain, Gauge, Shield, Zap, DollarSign, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const strategies = [
  { id: "balanced", name: "Balanced", model: "3hk/auto", icon: Brain, description: "AI-powered model selection weighing cost, latency, and capability.", metrics: { latency: "~0.8s", cost: "Optimized", uptime: "99.9%" } },
  { id: "speed", name: "Speed First", model: "3hk/nitro", icon: Gauge, description: "Prioritizes highest throughput and lowest time-to-first-token.", metrics: { latency: "~0.3s", cost: "Moderate", uptime: "99.5%" } },
  { id: "cost", name: "Cost First", model: "3hk/floor", icon: DollarSign, description: "Routes to the cheapest provider meeting quality thresholds.", metrics: { latency: "~1.5s", cost: "Lowest", uptime: "99.0%" } },
  { id: "secure", name: "Secure Route", model: "3hk/secure", icon: Shield, description: "Zero data retention providers with enterprise compliance.", metrics: { latency: "~1.0s", cost: "Premium", uptime: "99.9%" } },
];

export default function IntelligenceRoutePage() {
  const [active, setActive] = useState("balanced");
  const selected = strategies.find((s) => s.id === active)!;

  return (
    <div>
      <section className="relative overflow-hidden pt-14 pb-16 border-b border-border bg-surface">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <Badge variant="accent" className="mb-6">Core Feature</Badge>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 max-w-3xl">
            <span className="text-gradient">Intelligence Route</span>
          </h1>
          <p className="text-lg text-muted-dark max-w-2xl leading-relaxed mb-8">
            3 Hong Kong&apos;s intelligent routing engine selects the optimal model and provider for every API request.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/signup">Get API Key <ArrowRight className="h-4 w-4" /></Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/docs/routing">View documentation</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-2xl font-bold mb-8">Routing Strategies</h2>
          <div className="grid lg:grid-cols-5 gap-8">
            <div className="lg:col-span-2 space-y-3">
              {strategies.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActive(s.id)}
                  className={cn(
                    "w-full text-left rounded-xl border p-4 transition-all",
                    active === s.id ? "border-accent bg-accent-surface" : "border-border bg-surface hover:border-accent/40"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <s.icon className={cn("h-5 w-5", active === s.id ? "text-accent" : "text-muted")} />
                    <div>
                      <p className="font-semibold">{s.name}</p>
                      <p className="text-xs font-mono text-muted">{s.model}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
            <Card className="lg:col-span-3">
              <h3 className="text-xl font-bold mb-2">{selected.name}</h3>
              <p className="text-sm font-mono text-muted mb-4">{selected.model}</p>
              <p className="text-muted-dark leading-relaxed mb-6">{selected.description}</p>
              <div className="grid grid-cols-3 gap-4 mb-6">
                {[
                  { label: "Avg Latency", value: selected.metrics.latency, icon: Clock },
                  { label: "Cost", value: selected.metrics.cost, icon: DollarSign },
                  { label: "Uptime", value: selected.metrics.uptime, icon: Zap },
                ].map((m) => (
                  <div key={m.label} className="rounded-[10px] bg-background border border-border p-3 text-center">
                    <m.icon className="h-4 w-4 text-muted mx-auto mb-1" />
                    <p className="text-xs text-muted">{m.label}</p>
                    <p className="font-semibold text-sm">{m.value}</p>
                  </div>
                ))}
              </div>
              <pre className="rounded-[10px] bg-background border border-border p-4 text-sm font-mono text-muted-dark overflow-x-auto">
{`{ "model": "${selected.model}", "route": { "strategy": "${selected.id}" } }`}
              </pre>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
