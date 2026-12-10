import Link from "next/link";

export default function QuickstartPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-4">Quickstart</h1>
      <p className="text-lg text-muted leading-relaxed mb-4">
        Get up and running with 3HK Router in minutes. All requests use the OpenAI-compatible format.
      </p>
      <p className="text-sm text-accent bg-accent-surface border border-accent/20 rounded-lg px-3 py-2 mb-8">
        This quickstart describes a planned API. Only GET /api/v1/models works in this demo.
      </p>

      <div className="space-y-10">
        <section>
          <h2 className="text-2xl font-bold mb-4">1. Get an API key</h2>
          <p className="text-muted mb-4">
            Sign up and create an API key from your{" "}
            <Link href="/dashboard/keys" className="text-accent hover:underline">dashboard</Link>.
            Keys are a planned feature — no key is required for the demo model list.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">2. Make a request</h2>
          <p className="text-muted mb-4">
            Planned endpoint — not implemented in this demo (returns 404). Illustrative request to the chat completions endpoint:
          </p>
          <pre className="rounded-xl bg-surface border border-border p-5 text-sm font-mono overflow-x-auto text-muted leading-relaxed">
{`# NOT IMPLEMENTED in this demo — shown for illustration only.
curl http://localhost:3000/api/v1/chat/completions \\
  -H "Authorization: Bearer \${THREEHK_API_KEY}" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "openai/gpt-4o-mini",
    "messages": [
      {"role": "user", "content": "What is the capital of France?"}
    ]
  }'`}
          </pre>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">3. Use streaming</h2>
          <p className="text-muted mb-4">Planned — streaming requires the chat endpoint, which is not implemented. Add <code className="text-accent bg-accent-muted px-1.5 py-0.5 rounded text-sm">stream: true</code> in a future implementation:</p>
          <pre className="rounded-xl bg-surface border border-border p-5 text-sm font-mono overflow-x-auto text-muted leading-relaxed">
{`{
  "model": "anthropic/claude-sonnet-4",
  "messages": [{"role": "user", "content": "Write a haiku"}],
  "stream": true
}`}
          </pre>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">4. List available models</h2>
          <p className="text-muted mb-4">This is the only endpoint that works in this demo — public, no auth needed:</p>
          <pre className="rounded-xl bg-surface border border-border p-5 text-sm font-mono overflow-x-auto text-muted leading-relaxed">
{`curl http://localhost:3000/api/v1/models`}
          </pre>
        </section>
      </div>
    </div>
  );
}
