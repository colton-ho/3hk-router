import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { models, providers, stats } from "@/lib/data";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 pb-20 bg-surface">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-accent/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-surface px-4 py-1.5 text-sm text-accent font-medium mb-8">
          好在有 3 · Intelligence Route
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-foreground">
          <span className="text-gradient">Intelligence Route</span>
          <br />
          For Every LLM
        </h1>

        <p className="text-lg sm:text-xl text-muted-dark max-w-2xl mx-auto mb-10 leading-relaxed">
          Explore {models.length} sample models across {providers.length} providers. A concept demo of an LLM routing gateway UI.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Button asChild size="lg" className="min-w-[180px]">
            <Link href="/signup">
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="min-w-[180px]">
            <Link href="/intelligence-route">Intelligence Route</Link>
          </Button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {[
            { value: stats.monthlyTokens, label: "Monthly Tokens" },
            { value: stats.globalUsers, label: "Global Users" },
            { value: stats.providers, label: "Providers" },
            { value: stats.models, label: "Models" },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-4 rounded-xl bg-background border border-border-subtle">
              <p className="text-2xl sm:text-3xl font-bold text-accent">{stat.value}</p>
              <p className="text-sm text-muted mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
