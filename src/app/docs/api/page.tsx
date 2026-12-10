import { Badge } from "@/components/ui/badge";

export default function ApiReferencePage() {
  const endpoints = [
    {
      method: "GET",
      path: "/api/v1/models",
      description: "Returns 18 static sample models. No authentication required.",
    },
  ];

  const plannedEndpoints = [
    {
      method: "POST",
      path: "/api/v1/chat/completions",
      description: "Create a chat completion. Planned — not implemented in this demo.",
    },
    {
      method: "POST",
      path: "/api/v1/completions",
      description: "Create a text completion for legacy applications. Planned — not implemented.",
    },
    {
      method: "GET",
      path: "/api/v1/models/{model}",
      description: "Get details for a specific model. Planned — not implemented.",
    },
    {
      method: "GET",
      path: "/api/v1/generation",
      description: "Get metadata about a generation by ID. Planned — not implemented.",
    },
  ];

  return (
    <div>
      <h1 className="text-4xl font-bold mb-4">API Reference</h1>
      <p className="text-lg text-muted leading-relaxed mb-4">
        Base URL: <code className="text-accent bg-accent-muted px-2 py-0.5 rounded text-sm">http://localhost:3000/api/v1</code>{" "}
        <span className="text-sm">(local demo only — no hosted API exists)</span>
      </p>
      <p className="text-sm text-accent bg-accent-surface border border-accent/20 rounded-lg px-3 py-2 mb-8">
        Only GET /api/v1/models exists in this demo. All other endpoints below are planned and return 404.
      </p>

      <h2 className="text-2xl font-bold mb-6">Authentication</h2>
      <p className="text-muted mb-4">
        The demo <code className="text-accent bg-accent-muted px-1.5 py-0.5 rounded text-sm">/api/v1/models</code> endpoint is public.
        Authentication and API keys are planned but not implemented.
      </p>
      <pre className="rounded-xl bg-surface border border-border p-5 text-sm font-mono text-muted mb-10">
        {`# Planned — not implemented. No Authorization header is needed in this demo.
Authorization: Bearer 3hk-demo-xxxx`}
      </pre>

      <h2 className="text-2xl font-bold mb-6">Endpoints</h2>
      <div className="space-y-4">
        {endpoints.map((ep) => (
          <div key={ep.path} className="rounded-xl border border-border bg-surface p-5">
            <div className="flex items-center gap-3 mb-2">
              <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                ep.method === "GET" ? "bg-success/20 text-success" : "bg-accent-muted text-accent"
              }`}>
                {ep.method}
              </span>
              <code className="font-mono text-sm">{ep.path}</code>
            </div>
            <p className="text-sm text-muted">{ep.description}</p>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-4">Planned endpoints — not implemented</h2>
      <div className="space-y-4 opacity-60">
        {plannedEndpoints.map((ep) => (
          <div key={ep.path} className="rounded-xl border border-border bg-surface p-5">
            <div className="flex items-center gap-3 mb-2">
              <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                ep.method === "GET" ? "bg-success/20 text-success" : "bg-accent-muted text-accent"
              }`}>
                {ep.method}
              </span>
              <code className="font-mono text-sm">{ep.path}</code>
              <Badge variant="outline">Coming soon</Badge>
            </div>
            <p className="text-sm text-muted">{ep.description}</p>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-4">Request body (chat/completions)</h2>
      <p className="text-sm text-muted mb-3">Planned endpoint — not implemented in this demo.</p>
      <pre className="rounded-xl bg-surface border border-border p-5 text-sm font-mono overflow-x-auto text-muted leading-relaxed">
{`{
  "model": "string",           // Required. Model slug
  "messages": [...],           // Required. Chat messages
  "temperature": 0.7,          // Optional. 0-2
  "max_tokens": 1024,          // Optional. Max output tokens
  "stream": false,             // Optional. Enable streaming
  "provider": {                // Optional. Routing config
    "order": ["anthropic"],
    "allow_fallbacks": true,
    "sort": "price"
  }
}`}
      </pre>
    </div>
  );
}
