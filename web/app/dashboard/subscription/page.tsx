"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { SUBSCRIPTION_PLANS, SUBSCRIPTION_USAGE } from "@/data/dashboard-mock";

export default function SubscriptionPage() {
  const usage = SUBSCRIPTION_USAGE;

  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <div>
        <h1 className="text-2xl font-bold [font-family:var(--font-fraunces)]">Subscription & billing</h1>
        <p className="mt-2 text-sm text-[var(--dash-mid)]">Manage your Spotlight plan and usage limits.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Offers", ...usage.offers },
          { label: "Catalog items", ...usage.catalog },
          { label: "Subscribers", ...usage.subscribers },
        ].map((u) => (
          <div key={u.label} className="dash-card p-5">
            <p className="text-xs font-semibold uppercase text-[var(--dash-mid)]">{u.label}</p>
            <p className="mt-2 text-2xl font-bold [font-family:var(--font-fraunces)]">{u.used} <span className="text-base font-normal text-[var(--dash-muted)]">/ {u.limit}</span></p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/5">
              <div className="h-full rounded-full bg-[var(--dash-accent)]" style={{ width: `${(u.used / u.limit) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {SUBSCRIPTION_PLANS.map((plan, i) => (
          <motion.div key={plan.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className={`dash-card flex flex-col p-8 ${plan.id === "spotlight" ? "dash-glow-lime border-[var(--dash-accent)]/30" : ""}`}>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[var(--dash-mid)]">{plan.name}</p>
            <p className="mt-4 text-4xl font-bold [font-family:var(--font-fraunces)]">
              {plan.price === 0 ? "Free" : `₹${plan.price.toLocaleString("en-IN")}`}
              {plan.price > 0 && <span className="text-base font-normal text-[var(--dash-mid)]">/mo</span>}
            </p>
            <ul className="mt-8 flex-1 space-y-3 text-sm text-[var(--dash-mid)]">
              <li className="flex gap-2"><Check className="size-4 shrink-0 text-[var(--dash-accent)]" /> {plan.offers === 999 ? "Unlimited" : plan.offers} offers</li>
              <li className="flex gap-2"><Check className="size-4 shrink-0 text-[var(--dash-accent)]" /> {plan.catalog === 999 ? "Unlimited" : plan.catalog} catalog</li>
              {plan.drops && <li className="flex gap-2"><Check className="size-4 shrink-0 text-[var(--dash-accent)]" /> Drop calendar</li>}
              {plan.alerts && <li className="flex gap-2"><Check className="size-4 shrink-0 text-[var(--dash-accent)]" /> Alert broadcasts</li>}
            </ul>
            <button type="button" className={`mt-8 w-full rounded-xl py-3 text-sm font-bold ${plan.id === "spotlight" ? "bg-[var(--dash-accent)] text-[#111]" : "border border-[var(--dash-border)] hover:bg-white/5"}`}>
              {plan.id === "spotlight" ? "Current plan" : "Upgrade"}
            </button>
          </motion.div>
        ))}
      </div>

      <div className="dash-card p-6">
        <h2 className="font-semibold [font-family:var(--font-fraunces)]">Billing history</h2>
        <p className="mt-4 text-sm text-[var(--dash-mid)]">No invoices yet — Stripe integration placeholder.</p>
      </div>
      <Link href="/dashboard" className="text-sm text-[var(--dash-accent)] hover:underline">← Back to dashboard</Link>
    </div>
  );
}
