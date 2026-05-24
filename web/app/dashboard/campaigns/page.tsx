"use client";

import { DROPS } from "@/data/dashboard-mock";
import { Plus, Timer } from "lucide-react";

export default function CampaignsPage() {
  return (
    <div className="mx-auto max-w-[1400px] space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold [font-family:var(--font-fraunces)]">Campaigns & drops</h1>
          <p className="mt-2 text-sm text-[var(--dash-mid)]">Schedule launches, countdowns, and teaser campaigns.</p>
        </div>
        <button type="button" className="inline-flex items-center gap-2 rounded-xl bg-[var(--dash-accent)] px-5 py-2.5 text-sm font-bold text-[#111]">
          <Plus className="size-4" /> Schedule drop
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {DROPS.map((drop) => {
          const daysLeft = Math.ceil((new Date(drop.startsAt).getTime() - Date.now()) / 864e5);
          return (
            <div key={drop.id} className="dash-card overflow-hidden">
              <div className="border-b border-[var(--dash-border)] bg-gradient-to-br from-[#1a1a0a] to-[var(--dash-surface)] p-6">
                <div className="flex items-center gap-2 text-[var(--dash-accent)]">
                  <Timer className="size-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">{drop.status}</span>
                </div>
                <p className="mt-4 text-xl font-bold [font-family:var(--font-fraunces)]">{drop.name}</p>
                {drop.status === "scheduled" && daysLeft > 0 && (
                  <p className="mt-2 text-3xl font-bold text-[var(--dash-accent)] [font-family:var(--font-fraunces)]">{daysLeft}d</p>
                )}
              </div>
              <div className="p-5 text-sm text-[var(--dash-mid)]">
                <p>{new Date(drop.startsAt).toLocaleString()}</p>
                <p className="mt-2">{drop.subscribers} subscribers notified</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="dash-card p-6">
        <h2 className="font-semibold [font-family:var(--font-fraunces)]">Launch calendar</h2>
        <div className="mt-6 flex gap-4 overflow-x-auto pb-2">
          {["May", "Jun", "Jul", "Aug"].map((m) => (
            <div key={m} className="min-w-[200px] rounded-xl border border-[var(--dash-border)] p-4">
              <p className="text-xs font-bold uppercase text-[var(--dash-mid)]">{m} 2026</p>
              <div className="mt-3 h-24 rounded-lg bg-[var(--dash-surface-elevated)]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
