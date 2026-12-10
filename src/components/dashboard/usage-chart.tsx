"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { usageData } from "@/lib/data";

export function UsageChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={usageData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#7c73d5" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#7c73d5" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#ebebeb" />
        <XAxis dataKey="date" stroke="#727272" fontSize={12} tickLine={false} />
        <YAxis stroke="#727272" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
        <Tooltip
          contentStyle={{
            background: "#ffffff",
            border: "1px solid #d9d9d9",
            borderRadius: "10px",
            color: "#000000",
          }}
          formatter={(value: number, name: string) => [
            name === "cost" ? `$${value.toFixed(2)}` : value.toLocaleString(),
            name === "cost" ? "Cost" : name === "requests" ? "Requests" : "Tokens",
          ]}
        />
        <Area
          type="monotone"
          dataKey="cost"
          stroke="#7c73d5"
          fillOpacity={1}
          fill="url(#colorCost)"
          strokeWidth={2}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
