import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function DocsPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-4">Documentation</h1>
      <p className="text-lg text-muted leading-relaxed mb-4">
        3HK Router provides a unified API that gives you access to AI models through a single endpoint,
        while automatically handling fallbacks and selecting cost-effective options.
      </p>
      <p className="text-sm text-accent bg-accent-surface border border-accent/20 rounded-lg px-3 py-2 mb-8">
        This documentation describes a planned API. Only GET /api/v1/models works in this demo.
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mb-12">
        {[
          { href: "/docs/quickstart", title: "Quickstart", desc: "Make your first API call in under 5 minutes." },
          { href: "/docs/api", title: "API Reference", desc: "Full specification for all endpoints." },
          { href: "/docs/routing", title: "Provider Routing", desc: "Configure fallbacks, ordering, and sorting." },
          { href: "/docs/sdks", title: "SDKs", desc: "Type-safe client libraries for popular languages." },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-xl border border-border bg-surface p-5 hover:border-accent/40 transition-colors group"
          >
            <h3 className="font-semibold mb-1 flex items-center gap-2">
              {item.title}
              <ArrowRight className="h-4 w-4 text-muted group-hover:text-accent transition-colors" />
            </h3>
            <p className="text-sm text-muted">{item.desc}</p>
          </Link>
        ))}
      </div>

      <h2 className="text-2xl font-bold mb-4">OpenAI Compatible (planned)</h2>
      <p className="text-muted leading-relaxed mb-4">
        A future implementation would implement the OpenAI API specification for <code className="text-accent bg-accent-muted px-1.5 py-0.5 rounded text-sm">/completions</code> and{" "}
        <code className="text-accent bg-accent-muted px-1.5 py-0.5 rounded text-sm">/chat/completions</code> endpoints.
        The chat endpoint is not implemented in this demo. The base URL below is illustrative and local only:
        <code className="text-accent bg-accent-muted px-1.5 py-0.5 rounded text-sm">http://localhost:3000/api/v1</code>.
      </p>

      <pre className="rounded-xl bg-surface border border-border p-5 text-sm font-mono overflow-x-auto text-muted leading-relaxed">
{`# Illustrative only — chat completions is not implemented in this demo.
from openai import OpenAI

client = OpenAI(
    base_url="http://localhost:3000/api/v1",
    api_key="3hk-demo-xxxx"
)

response = client.chat.completions.create(
    model="anthropic/claude-sonnet-4",
    messages=[{"role": "user", "content": "Hello!"}]
)`}
      </pre>
    </div>
  );
}
