import { Key, CreditCard, UserPlus } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    step: 1,
    title: "Sign up",
    description: "Create an account to get started. You can set up an org for your team later.",
  },
  {
    icon: CreditCard,
    step: 2,
    title: "Buy credits",
    description: "Credits can be used with any model or provider. Pay only for what you use.",
    visual: (
      <div className="mt-4 space-y-2">
        {[
          { date: "Apr 1", amount: "$99" },
          { date: "Mar 30", amount: "$10" },
        ].map((tx) => (
          <div key={tx.date} className="flex items-center justify-between rounded-lg bg-surface-elevated border border-border px-3 py-2 text-sm">
            <span className="text-muted">{tx.date}</span>
            <span className="font-medium text-success">{tx.amount}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    icon: Key,
    step: 3,
    title: "Get your API key",
    description: "Create an API key and start making requests. Fully OpenAI compatible.",
    visual: (
      <div className="mt-4 rounded-lg bg-surface-elevated border border-border px-4 py-3 font-mono text-sm">
        <span className="text-muted">3HK_API_KEY</span>
        <div className="mt-1 text-muted tracking-widest">••••••••••••••••</div>
      </div>
    ),
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-3xl font-bold text-center mb-16">Get started in minutes</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.step} className="relative">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-white text-sm font-bold">
                  {step.step}
                </div>
                <step.icon className="h-5 w-5 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{step.description}</p>
              {step.visual}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
