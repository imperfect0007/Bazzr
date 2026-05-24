"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type Props = {
  data: { day: string; visits: number; wishlists?: number }[];
  height?: number;
};

export function VisitTrendChart({ data, height = 120 }: Props) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="visitGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c6ff00" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#c6ff00" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
        <XAxis dataKey="day" tick={{ fill: "#525252", fontSize: 10 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: "#525252", fontSize: 10 }} axisLine={false} tickLine={false} />
        <Tooltip
          contentStyle={{ background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, fontSize: 12 }}
          labelStyle={{ color: "#fafafa" }}
        />
        <Area type="monotone" dataKey="visits" stroke="#c6ff00" strokeWidth={2} fill="url(#visitGrad)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}
