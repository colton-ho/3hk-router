import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { UsageChart } from "@/components/dashboard/usage-chart";
const recentRequests = [
  { model: "openai/gpt-4o-mini", tokens: 1240, cost: 0.0024, status: "success", time: "2 min ago" },
  { model: "anthropic/claude-sonnet-4", tokens: 4820, cost: 0.089, status: "success", time: "5 min ago" },
  { model: "google/gemini-2.5-flash", tokens: 890, cost: 0.0008, status: "success", time: "12 min ago" },
  { model: "deepseek/deepseek-v3", tokens: 3200, cost: 0.0041, status: "success", time: "18 min ago" },
  { model: "meta-llama/llama-3.2-3b-instruct:free", tokens: 560, cost: 0, status: "success", time: "25 min ago" },
  { model: "openai/gpt-4.1", tokens: 8900, cost: 0.142, status: "error", time: "31 min ago" },
];

export default function ActivityPage() {
  return (
    <div className="max-w-5xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Activity</h1>
        <p className="text-muted text-sm mt-1">Real-time usage metrics and request history.</p>
      </div>

      <Card className="mb-8">
        <h2 className="font-semibold mb-6">Daily spend</h2>
        <UsageChart />
      </Card>

      <Card>
        <h2 className="font-semibold mb-4">Recent requests</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-muted text-left">
                <th className="pb-3 font-medium">Model</th>
                <th className="pb-3 font-medium">Tokens</th>
                <th className="pb-3 font-medium">Cost</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Time</th>
              </tr>
            </thead>
            <tbody>
              {recentRequests.map((req, i) => (
                <tr key={i} className="border-b border-border-subtle last:border-0">
                  <td className="py-3 font-mono text-xs">{req.model}</td>
                  <td className="py-3">{req.tokens.toLocaleString()}</td>
                  <td className="py-3">{req.cost === 0 ? "Free" : `$${req.cost.toFixed(4)}`}</td>
                  <td className="py-3">
                    <Badge variant={req.status === "success" ? "success" : "outline"}>
                      {req.status}
                    </Badge>
                  </td>
                  <td className="py-3 text-muted">{req.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
