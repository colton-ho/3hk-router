"use client";

import { useState } from "react";
import { CreditCard } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const creditPacks = [
  { amount: 10, bonus: 0, popular: false },
  { amount: 25, bonus: 2, popular: false },
  { amount: 50, bonus: 5, popular: true },
  { amount: 100, bonus: 15, popular: false },
  { amount: 250, bonus: 50, popular: false },
];

export default function CreditsPage() {
  const [selected, setSelected] = useState(50);

  const pack = creditPacks.find((p) => p.amount === selected)!;

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Credits</h1>
        <p className="text-muted text-sm mt-1">
          Illustrative credit packs. Current balance: <span className="text-success font-medium">$47.32 (demo)</span>
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
        {creditPacks.map((pack) => (
          <button
            key={pack.amount}
            onClick={() => setSelected(pack.amount)}
            className={cn(
              "relative rounded-xl border p-4 text-left transition-all",
              selected === pack.amount
                ? "border-accent bg-accent-muted"
                : "border-border bg-surface hover:border-accent/40"
            )}
          >
            {pack.popular && (
              <span className="absolute -top-2.5 left-3 text-xs bg-accent text-white px-2 py-0.5 rounded-full">
                Popular
              </span>
            )}
            <p className="text-2xl font-bold">${pack.amount}</p>
            {pack.bonus > 0 && (
              <p className="text-xs text-success mt-1">+${pack.bonus} bonus</p>
            )}
          </button>
        ))}
      </div>

      <Card>
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-sm text-muted">You&apos;ll receive</p>
            <p className="text-3xl font-bold">${pack.amount + pack.bonus}</p>
          </div>
          <CreditCard className="h-8 w-8 text-muted" />
        </div>
        <Button className="w-full" size="lg" disabled>
          Payments not enabled in demo
        </Button>
        <p className="text-xs text-muted text-center mt-3">
          Demo only — no payment is processed.
        </p>
      </Card>
    </div>
  );
}
