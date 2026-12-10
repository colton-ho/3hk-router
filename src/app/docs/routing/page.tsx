export default function RoutingPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-4">Provider Routing</h1>
      <p className="text-lg text-muted leading-relaxed mb-8">
        3HK Router routes requests to the best available providers for your model. Customize routing with the provider object.
      </p>

      <h2 className="text-2xl font-bold mb-4">Provider object</h2>
      <pre className="rounded-xl bg-surface border border-border p-5 text-sm font-mono overflow-x-auto text-muted leading-relaxed mb-8">
{`{
  "model": "anthropic/claude-sonnet-4",
  "provider": {
    "order": ["anthropic", "google"],
    "allow_fallbacks": true,
    "sort": "price"
  },
  "messages": [...]
}`}
      </pre>

      <div className="space-y-6">
        {[
          { field: "order", desc: "Array of provider slugs to prioritize, in order." },
          { field: "allow_fallbacks", desc: "Whether to fall back to other providers on error. Default: true." },
          { field: "sort", desc: 'Sort providers by "price", "throughput", or "latency".' },
          { field: "require_parameters", desc: "Only use providers that support all parameters in your request." },
          { field: "data_collection", desc: 'Set to "deny" to only use providers with zero data retention.' },
        ].map((item) => (
          <div key={item.field} className="border-l-2 border-accent pl-4">
            <code className="text-accent font-mono text-sm">{item.field}</code>
            <p className="text-sm text-muted mt-1">{item.desc}</p>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-4">Model variants</h2>
      <p className="text-muted mb-4">Append variants to model slugs to change routing behavior:</p>
      <div className="space-y-3">
        {[
          { variant: ":nitro", desc: "Sort providers by throughput for fastest response." },
          { variant: ":floor", desc: "Sort providers by price for lowest cost." },
        ].map((item) => (
          <div key={item.variant} className="rounded-lg bg-surface border border-border px-4 py-3">
            <code className="text-accent font-mono text-sm">{item.variant}</code>
            <p className="text-sm text-muted mt-1">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
