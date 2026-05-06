"use client";

import { useSyncExternalStore } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const marketData = [
  { sector: "Healthcare", value: 92 },
  { sector: "Trades", value: 81 },
  { sector: "Food", value: 67 },
  { sector: "Auto", value: 74 },
  { sector: "Retail", value: 59 },
];

const pipelineData = [
  { name: "Funding", value: 38, color: "#147d6f" },
  { name: "Advisory", value: 28, color: "#c2802f" },
  { name: "Digital", value: 22, color: "#3b5f7d" },
  { name: "Accounting", value: 12, color: "#8c3f5d" },
];

export function MarketOpportunityChart() {
  const mounted = useMounted();

  if (!mounted) {
    return <ChartSkeleton bars={5} />;
  }

  return (
    <div className="h-64 min-w-0 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={marketData} margin={{ top: 8, right: 0, left: -24, bottom: 0 }}>
          <CartesianGrid stroke="#dfe5df" vertical={false} />
          <XAxis dataKey="sector" tickLine={false} axisLine={false} fontSize={12} />
          <YAxis tickLine={false} axisLine={false} fontSize={12} />
          <Tooltip
            cursor={{ fill: "rgba(20, 125, 111, 0.08)" }}
            contentStyle={{
              border: "1px solid #dfe5df",
              borderRadius: 8,
              boxShadow: "0 16px 40px rgba(16, 22, 20, 0.12)",
            }}
          />
          <Bar dataKey="value" radius={[6, 6, 0, 0]} fill="#147d6f" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function PipelineMixChart() {
  const mounted = useMounted();

  if (!mounted) {
    return <ChartSkeleton bars={4} compact />;
  }

  return (
    <div className="h-52 min-w-0 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={pipelineData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={46}
            outerRadius={76}
            paddingAngle={3}
          >
            {pipelineData.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              border: "1px solid #dfe5df",
              borderRadius: 8,
              boxShadow: "0 16px 40px rgba(16, 22, 20, 0.12)",
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

function useMounted() {
  return useSyncExternalStore(emptySubscribe, clientSnapshot, serverSnapshot);
}

function emptySubscribe() {
  return () => {};
}

function clientSnapshot() {
  return true;
}

function serverSnapshot() {
  return false;
}

function ChartSkeleton({ bars, compact = false }: { bars: number; compact?: boolean }) {
  return (
    <div className={`flex w-full items-end gap-3 ${compact ? "h-52 justify-center" : "h-64"}`}>
      {Array.from({ length: bars }).map((_, index) => (
        <div
          key={index}
          className="w-full rounded-[8px] bg-[#edf3ef]"
          style={{ height: `${42 + index * 9}%` }}
        />
      ))}
    </div>
  );
}
