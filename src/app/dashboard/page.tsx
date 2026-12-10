import Link from "next/link";
import { ArrowUpRight, Key, Zap, DollarSign, Activity } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UsageChart } from "@/components/dashboard/usage-chart";
import { usageData, mockApiKeys } from "@/lib/data";

const totalRequests = usageData.reduce((s, d) => s + d.requests, 0);
const totalCost = usageData.reduce((s, d) => s + d.cost, 0);
const totalTokens = usageData.reduce((s, d) => s + d.tokens, 0);

export default function DashboardPage() {
  return (
    <div className="max-w-5xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Overview</h1>
          <p className="text-muted text-sm mt-1">Welcome back. Here&apos;s your sample usage summary (demo data).</p>
        </div>
        <Button asChild variant="secondary" size="sm">
          <Link href="/dashboard/credits">
            <DollarSign className="h-4 w-4" />
            Add Credits
          </Link>
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Credit Balance", value: "$47.32 (demo)", icon: DollarSign, color: "text-success" },
          { label: "Requests (7d)", value: totalRequests.toLocaleString(), icon: Activity, color: "text-accent" },
          { label: "Tokens (7d)", value: `${(totalTokens / 1_000_000).toFixed(1)}M`, icon: Zap, color: "text-warning" },
          { label: "Spend (7d)", value: `$${totalCost.toFixed(2)}`, icon: DollarSign, color: "text-foreground" },
        ].map((stat) => (
          <Card key={stat.label} className="p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-muted">{stat.label}</p>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </div>
            <p className="text-2xl font-bold">{stat.value}</p>
          </Card>
        ))}
      </div>

      <Card className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-semibold">Usage over time</h2>
          <span className="text-xs text-muted">Last 7 days · illustrative</span>
        </div>
        <UsageChart />
      </Card>

      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold flex items-center gap-2">
            <Key className="h-4 w-4 text-accent" />
            API Keys
          </h2>
          <Button asChild variant="ghost" size="sm">
            <Link href="/dashboard/keys">
              Manage
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </Button>
        </div>
        <div className="space-y-3">
          {mockApiKeys.map((key) => (
            <div
              key={key.id}
              className="flex items-center justify-between rounded-lg bg-background border border-border px-4 py-3"
            >
              <div>
                <p className="font-medium text-sm">{key.name}</p>
                <p className="font-mono text-xs text-muted mt-0.5">
                  {key.key.slice(0, 12)}••••••••
                </p>
              </div>
              <div className="text-right text-xs text-muted">
                <p>{key.requests.toLocaleString()} requests</p>
                <p>Last used {key.lastUsed}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
