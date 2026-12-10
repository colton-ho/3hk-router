# 3HK Router

> **Concept demo only** — this is a front-end showcase. No live LLM gateway, no provider integration, no authentication, no payments. All model/pricing/usage/key data is illustrative sample data.

A front-end concept showcase for an LLM routing gateway, inspired by [OpenRouter](https://openrouter.ai).

## Features

- **Landing page (static)** — hero, stats, features, featured models, announcements
- **Model browser** — browse 18 sample models, search and filter by provider
- **Model detail pages** — sample capabilities, pricing, and illustrative code snippets
- **Dashboard (demo UI, local state only)** — usage charts, API key list, credits, settings
- **Documentation** — quickstart, API reference, provider routing, SDK concepts
- **API routes** — only `GET /api/v1/models`, which returns static sample data

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Usage

The only working endpoint is the static model list — no authentication required:

```bash
curl http://localhost:3000/api/v1/models
```

`POST /api/v1/chat/completions` is **not implemented** — it returns 404. An illustrative request would look like this (do not run it against this demo):

```bash
# NOT IMPLEMENTED — returns 404. Shown for illustration only.
curl http://localhost:3000/api/v1/chat/completions \
  -H "Authorization: Bearer 3hk-demo-xxxx" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "openai/gpt-4o-mini",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'
```

## Known limitations

- Chat completions and all other inference endpoints are not implemented.
- No authentication, API keys, or rate limiting — nothing is validated server-side.
- No provider integration: models, pricing, latency and throughput are sample data only.
- No payments: credits and purchases are display-only and no transaction is processed.
- No persistence: dashboard keys are generated in the browser and lost on reload.
- No live stats: token volume and user counts are not measured.
- `api.3hkrouter.com` does not exist; do not point clients at it.
- Automated unit tests cover utilities, sample data and the model-list endpoint; there is no end-to-end or integration test suite.

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS 4
- Recharts
- Lucide React

## Project Structure

```
src/
├── app/              # Pages and API routes
├── components/       # UI components
└── lib/              # Data, utilities
```
