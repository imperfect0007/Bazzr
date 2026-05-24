"use client";

import { Bell, Heart, MousePointerClick, TrendingUp, Users, Zap } from "lucide-react";
import { PremiumStatCard } from "@/components/dashboard/analytics/premium-stat-card";
import { VisitTrendChart } from "@/components/dashboard/analytics/visit-trend-chart";
import { ActivityFeed, PeakHoursHeatmap } from "@/components/dashboard/analytics/activity-feed";
import {
  LIVE_ACTIVITY,
  OVERVIEW_STATS,
  PEAK_HOURS,
  TOP_PRODUCTS,
  VISIT_TREND,
} from "@/data/dashboard-mock";

export default function DashboardOverviewPage() {
  const s = OVERVIEW_STATS;

  return (
    <div className="mx-auto max-w-[1400px] space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight [font-family:var(--font-fraunces)] md:text-3xl">Good morning, Priya</h1>
        <p className="mt-2 text-sm text-[var(--dash-mid)]">Here&apos;s what shoppers are doing with Bacha Pride today.</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <PremiumStatCard label="Visit intents today" value={s.visitIntentsToday} change={s.visitChange} icon={Zap} accent>
          <VisitTrendChart data={VISIT_TREND} />
        </PremiumStatCard>
        <PremiumStatCard label="Wishlist saves" value={s.wishlistSaves} change={s.wishlistChange} icon={Heart} hint="Engagement growth" />
        <PremiumStatCard label="Offer performance" value={`${s.offerCtr}% CTR`} icon={MousePointerClick} hint={`${s.offerViews} views · ${s.offerClicks} clicks`} />
        <PremiumStatCard label="Alert subscribers" value={s.subscribers} change={s.subscriberChange} icon={Users} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="dash-card lg:col-span-2 p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold [font-family:var(--font-fraunces)]">Weekly traffic</h2>
            <span className="flex items-center gap-1 text-xs font-semibold text-[var(--dash-success)]"><TrendingUp className="size-3.5" /> +18.4%</span>
          </div>
          <div className="mt-6 h-48">
            <VisitTrendChart data={VISIT_TREND} height={180} />
          </div>
        </div>
        <div className="dash-card p-6">
          <h2 className="font-semibold [font-family:var(--font-fraunces)]">Revenue estimate</h2>
          <p className="mt-4 text-3xl font-bold text-[var(--dash-accent)] [font-family:var(--font-fraunces)]">₹{(s.revenueEstimate / 1000).toFixed(0)}k</p>
          <p className="mt-2 text-xs text-[var(--dash-mid)]">Based on visit intent × avg. ticket placeholder</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="dash-card p-6">
          <h2 className="mb-6 font-semibold [font-family:var(--font-fraunces)]">Peak shopper hours</h2>
          <PeakHoursHeatmap data={PEAK_HOURS} />
        </div>
        <div className="dash-card p-6">
          <h2 className="mb-6 font-semibold [font-family:var(--font-fraunces)]">Top products</h2>
          <div className="space-y-4">
            {TOP_PRODUCTS.map((p, i) => (
              <div key={p.name} className="flex items-center gap-4">
                <span className="flex size-8 items-center justify-center rounded-lg bg-[var(--dash-accent-soft)] text-xs font-bold text-[var(--dash-accent)]">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{p.name}</p>
                  <p className="text-xs text-[var(--dash-mid)]">{p.views} views · {p.saves} saves</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="dash-card p-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="flex items-center gap-2 font-semibold [font-family:var(--font-fraunces)]">
            <Bell className="size-4 text-[var(--dash-accent)]" /> Live shopper activity
          </h2>
          <span className="flex items-center gap-1.5 text-xs text-[var(--dash-success)]">
            <span className="size-2 animate-pulse rounded-full bg-[var(--dash-success)]" /> Real-time
          </span>
        </div>
        <ActivityFeed items={LIVE_ACTIVITY} />
      </div>
    </div>
  );
}
