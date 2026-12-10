import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DemoBanner } from "@/components/ui/demo-banner";

export default function PricingPage() {
  return (
    <>
      <DemoBanner />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Simple, pay-as-you-go pricing</h1>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Illustrative pricing for a concept demo. No subscriptions, no payments, and no tokens are delivered.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
          {[
            {
              title: "Pay as you go",
              price: "$0",
              subtitle: "No monthly fee",
              features: ["Access all sample models", "Automatic provider failover", "Usage analytics dashboard", "OpenAI-compatible API"],
              cta: "Get started",
              popular: false,
            },
            {
              title: "Credits",
              price: "From $10",
              subtitle: "Pre-purchase credits",
              features: ["Bonus credits on larger packs", "Credits never expire", "Team sharing", "Priority support"],
              cta: "Buy credits",
              popular: true,
            },
            {
              title: "Enterprise",
              price: "Custom",
              subtitle: "For large teams",
              features: ["Volume discounts", "SLA guarantees", "Custom data policies", "Dedicated support"],
              cta: "Contact sales",
              popular: false,
            },
          ].map((plan) => (
            <Card
              key={plan.title}
              className={`relative ${plan.popular ? "border-accent glow-accent" : ""}`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs bg-accent text-white px-3 py-1 rounded-full">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold">{plan.title}</h3>
              <p className="text-3xl font-bold mt-2">{plan.price}</p>
              <p className="text-sm text-muted">{plan.subtitle}</p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="h-4 w-4 text-success shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                asChild
                variant={plan.popular ? "primary" : "secondary"}
                className="w-full mt-8"
              >
                <Link href={plan.title === "Enterprise" ? "mailto:enterprise@three.com.hk" : "/signup"}>
                  {plan.cta}
                </Link>
              </Button>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <p className="text-muted mb-4">
            See per-model pricing on the{" "}
            <Link href="/models" className="text-accent hover:underline">models page</Link>.
          </p>
          <p className="text-xs text-muted">All prices shown are illustrative sample data. Payments are not enabled in this demo.</p>
        </div>
      </div>
    </>
  );
}
