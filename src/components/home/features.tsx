import Link from "next/link";
import { Brain, Globe, Shield, Zap, Layers } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Brain,
    title: "Intelligence Route",
    description:
      "AI-powered routing automatically selects the best model and provider for each request.",
    link: "/intelligence-route",
    linkText: "Explore routing",
  },
  {
    icon: Layers,
    title: "One API for Any Model",
    description:
      "Access all major models through a single, unified interface. OpenAI SDK works out of the box.",
    link: "/models",
    linkText: "Browse all",
  },
  {
    icon: Globe,
    title: "Higher Availability",
    description:
      "Reliable AI models via distributed infrastructure. Fall back to other providers when one goes down.",
    link: "/docs/routing",
    linkText: "Learn more",
  },
  {
    icon: Zap,
    title: "Price and Performance",
    description:
      "Keep costs in check without sacrificing speed. Edge routing for minimal latency.",
    link: "/pricing",
    linkText: "Learn more",
  },
  {
    icon: Shield,
    title: "Custom Data Policies",
    description:
      "Fine-grained data policies ensure prompts only go to trusted models and providers.",
    link: "/docs",
    linkText: "View docs",
  },
];

export function Features() {
  return (
    <section className="py-20 border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Card key={feature.title} className="group">
              <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-accent-surface border border-accent/20 mb-4 group-hover:bg-accent/10 transition-colors">
                <feature.icon className="h-5 w-5 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted leading-relaxed mb-4">{feature.description}</p>
              <Link
                href={feature.link}
                className="text-sm text-accent hover:text-accent-hover transition-colors font-medium"
              >
                {feature.linkText} →
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
