"use client";

import { motion } from "framer-motion";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import type { DashboardSignal, SignalType } from "@/data/dashboard-mock";
import { Bell, Eye, Heart, MapPin, Percent } from "lucide-react";
import { cn } from "@/lib/utils";

const ICONS: Record<SignalType, typeof Heart> = {
  visit: MapPin,
  wishlist: Heart,
  alert: Bell,
  offer_click: Percent,
  catalog_tap: Eye,
};

const COLORS: Record<SignalType, string> = {
  visit: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  wishlist: "text-blue-400 bg-blue-400/10 border-blue-400/20",
  alert: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  offer_click: "text-[var(--dash-accent2)] bg-[var(--dash-accent2)]/10 border-[var(--dash-accent2)]/20",
  catalog_tap: "text-purple-400 bg-purple-400/10 border-purple-400/20",
};

export function ActivityFeed({ items, compact }: { items: DashboardSignal[]; compact?: boolean }) {
  return (
    <div className={cn("space-y-2", compact && "max-h-[320px] overflow-y-auto pr-1")}>
      {items.map((item, i) => {
        const Icon = ICONS[item.type];
        return (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.04 }}
            className="flex gap-4 rounded-xl border border-[var(--dash-border)] bg-[var(--dash-surface-elevated)]/50 px-4 py-3.5 transition-colors hover:border-white/12"
          >
            <div className={cn("flex size-9 shrink-0 items-center justify-center rounded-lg border", COLORS[item.type])}>
              <Icon className="size-4" strokeWidth={1.75} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-[var(--dash-ink)]">{item.message}</p>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[var(--dash-mid)]">
                <span>{item.time}</span>
                {item.area && <span>· {item.area}</span>}
                {item.score && <span className="rounded-full bg-[var(--dash-accent-soft)] px-2 py-0.5 text-[var(--dash-accent)]">Score {item.score}</span>}
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

export function PeakHoursHeatmap({ data }: { data: { hour: string; value: number }[] }) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div className="grid grid-cols-6 gap-2 sm:grid-cols-12">
      {data.map((d) => (
        <div key={d.hour} className="flex flex-col items-center gap-2">
          <div
            className="w-full rounded-md transition-all"
            style={{
              height: `${Math.max(24, (d.value / max) * 64)}px`,
              background: `rgba(198, 255, 0, ${0.15 + (d.value / max) * 0.65})`,
            }}
            title={`${d.hour}: ${d.value} signals`}
          />
          <span className="text-[0.6rem] text-[var(--dash-muted)]">{d.hour}</span>
        </div>
      ))}
    </div>
  );
}

export function MiniBarChart({ data }: { data: { name: string; value: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={160}>
      <BarChart data={data} layout="vertical" margin={{ left: 0, right: 8 }}>
        <XAxis type="number" hide />
        <Tooltip contentStyle={{ background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, fontSize: 12 }} />
        <Bar dataKey="value" fill="#c6ff00" radius={[0, 4, 4, 0]} barSize={14} />
      </BarChart>
    </ResponsiveContainer>
  );
}
