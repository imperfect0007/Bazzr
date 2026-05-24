"use client";

import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ANALYTICS_TRAFFIC, CATEGORY_PERF, FUNNEL_DATA } from "@/data/dashboard-mock";

const COLORS = ["#c6ff00", "#e0632f", "#10b981", "#8b5cf6", "#f59e0b"];

export default function AnalyticsPage() {
  return (
    <div className="mx-auto max-w-[1400px] space-y-8">
      <div>
        <h1 className="text-2xl font-bold [font-family:var(--font-fraunces)]">Analytics</h1>
        <p className="mt-2 text-sm text-[var(--dash-mid)]">Deep insights — traffic, engagement, and conversion.</p>
      </div>

      <div className="dash-card p-6">
        <h2 className="mb-6 font-semibold [font-family:var(--font-fraunces)]">Traffic & engagement</h2>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={ANALYTICS_TRAFFIC}>
            <defs>
              <linearGradient id="a1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#c6ff00" stopOpacity={0.35} /><stop offset="100%" stopColor="#c6ff00" stopOpacity={0} /></linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
            <XAxis dataKey="day" tick={{ fill: "#525252", fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "#525252", fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8 }} />
            <Area type="monotone" dataKey="engagement" stroke="#c6ff00" fill="url(#a1)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="dash-card p-6">
          <h2 className="mb-6 font-semibold [font-family:var(--font-fraunces)]">Conversion funnel</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={FUNNEL_DATA} layout="vertical" margin={{ left: 20 }}>
              <XAxis type="number" tick={{ fill: "#525252", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="stage" width={100} tick={{ fill: "#8a8a8a", fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8 }} />
              <Bar dataKey="value" fill="#c6ff00" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="dash-card p-6">
          <h2 className="mb-6 font-semibold [font-family:var(--font-fraunces)]">Category performance</h2>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={CATEGORY_PERF} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={2}>
                {CATEGORY_PERF.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 flex flex-wrap justify-center gap-4">
            {CATEGORY_PERF.map((c, i) => (
              <span key={c.name} className="flex items-center gap-2 text-xs"><span className="size-2 rounded-full" style={{ background: COLORS[i] }} />{c.name}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
