"use client";

import { useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ActivityFeed } from "@/components/dashboard/analytics/activity-feed";
import { PremiumStatCard } from "@/components/dashboard/analytics/premium-stat-card";
import { SIGNALS, VISIT_TREND } from "@/data/dashboard-mock";
import { Filter, TrendingUp, Users, Zap } from "lucide-react";

const FILTERS = ["All", "Visit", "Wishlist", "Alert", "Offer", "Catalog"];

export default function SignalsPage() {
  const [filter, setFilter] = useState("All");
  const filtered = SIGNALS.filter((s) => {
    if (filter === "All") return true;
    if (filter === "Visit") return s.type === "visit";
    if (filter === "Wishlist") return s.type === "wishlist";
    if (filter === "Alert") return s.type === "alert";
    if (filter === "Offer") return s.type === "offer_click";
    return s.type === "catalog_tap";
  });

  return (
    <div className="mx-auto max-w-[1400px] space-y-8">
      <div>
        <h1 className="text-2xl font-bold [font-family:var(--font-fraunces)]">Shopper signals</h1>
        <p className="mt-2 text-sm text-[var(--dash-mid)]">CRM intelligence — every intent signal from your storefront.</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <PremiumStatCard label="High intent (7d)" value={28} change={22} icon={Zap} accent />
        <PremiumStatCard label="Repeat engagement" value="34%" change={5.2} icon={TrendingUp} />
        <PremiumStatCard label="Unique shoppers" value={89} icon={Users} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="dash-card lg:col-span-2 p-6">
          <h2 className="mb-6 font-semibold [font-family:var(--font-fraunces)]">Engagement trend</h2>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={VISIT_TREND}>
              <defs>
                <linearGradient id="sigGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#c6ff00" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#c6ff00" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="day" tick={{ fill: "#525252", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#525252", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8 }} />
              <Area type="monotone" dataKey="visits" stroke="#c6ff00" fill="url(#sigGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="dash-card p-6">
          <h2 className="mb-4 font-semibold [font-family:var(--font-fraunces)]">Traffic funnel</h2>
          {["Store views", "Catalog taps", "Offer clicks", "Visit intents"].map((stage, i) => (
            <div key={stage} className="mb-4">
              <div className="flex justify-between text-xs"><span className="text-[var(--dash-mid)]">{stage}</span><span>{100 - i * 22}%</span></div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/5">
                <div className="h-full rounded-full bg-[var(--dash-accent)]" style={{ width: `${100 - i * 22}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="dash-card p-6">
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <Filter className="size-4 text-[var(--dash-mid)]" />
          {FILTERS.map((f) => (
            <button key={f} type="button" onClick={() => setFilter(f)} className="rounded-full px-4 py-1.5 text-xs font-semibold transition-colors" style={{ background: filter === f ? "var(--dash-accent)" : "rgba(255,255,255,0.06)", color: filter === f ? "#111" : "var(--dash-mid)" }}>{f}</button>
          ))}
          <input type="date" className="ml-auto rounded-lg border border-[var(--dash-border)] bg-transparent px-3 py-1.5 text-xs text-[var(--dash-mid)]" />
        </div>
        <ActivityFeed items={filtered} />
      </div>
    </div>
  );
}
