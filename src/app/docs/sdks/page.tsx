import { Badge } from "@/components/ui/badge";

export default function SDKsPage() {
  const sdks = [
    { lang: "Python", install: "pip install 3hk-router", usage: "from hk_router import Client" },
    { lang: "TypeScript", install: "npm install @3hk/router", usage: "import { Client } from '@3hk/router'" },
    { lang: "Go", install: "go get github.com/3hk/router-go", usage: 'import "github.com/3hk/router-go"' },
    { lang: "Rust", install: 'cargo add hk-router', usage: "use hk_router::Client;" },
  ];

  return (
    <div>
      <div className="flex items-center gap-3 mb-4 flex-wrap">
        <h1 className="text-4xl font-bold">SDKs</h1>
        <Badge variant="outline">Planned — not published</Badge>
      </div>
      <p className="text-lg text-muted leading-relaxed mb-4">
        Planned client libraries with full type safety. <strong>These packages are not published</strong> and the
        commands below are illustrative only — do not run them.
      </p>
      <p className="text-sm text-accent bg-accent-surface border border-accent/20 rounded-lg px-3 py-2 mb-8">
        This documentation describes a planned API. Only GET /api/v1/models works in this demo.
      </p>

      <div className="space-y-6">
        {sdks.map((sdk) => (
          <div key={sdk.lang} className="rounded-xl border border-border bg-surface p-6 opacity-75">
            <div className="flex items-center gap-3 mb-3">
              <h3 className="text-lg font-semibold">{sdk.lang}</h3>
              <Badge variant="outline">Planned — not published</Badge>
            </div>
            <pre className="rounded-lg bg-background border border-border p-4 text-sm font-mono text-muted mb-3">
              {sdk.install}
            </pre>
            <pre className="rounded-lg bg-background border border-border p-4 text-sm font-mono text-accent">
              {sdk.usage}
            </pre>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-4">OpenAI SDK compatibility (planned)</h2>
      <p className="text-muted mb-4">
        Planned: you would use the official OpenAI SDK as a drop-in replacement. The local base URL below is
        illustrative only, and the chat completions endpoint is not implemented in this demo.
      </p>
      <pre className="rounded-xl bg-surface border border-border p-5 text-sm font-mono overflow-x-auto text-muted leading-relaxed">
{`// Illustrative only — chat completions is not implemented in this demo.
import OpenAI from 'openai';

const client = new OpenAI({
  baseURL: 'http://localhost:3000/api/v1',
  apiKey: process.env.THREEHK_API_KEY,
});

const completion = await client.chat.completions.create({
  model: 'google/gemini-2.5-flash',
  messages: [{ role: 'user', content: 'Hello!' }],
});`}
      </pre>
    </div>
  );
}
