"use client";

import { useState } from "react";
import { ADMIN_OVERVIEW, ADMIN_STORES, ADMIN_USERS } from "@/data/mock";
import { StatCard } from "@/components/ui/stat-card";
import { Store, Users, Zap, CreditCard } from "lucide-react";
import { useToast } from "@/components/toast-context";

export default function AdminPage() {
  const toast = useToast();
  const [stores, setStores] = useState(ADMIN_STORES);
  const overview = ADMIN_OVERVIEW;

  function setStatus(id: string, status: string) {
    setStores((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
    toast.show(`Store ${status}`);
  }

  return (
    <div className="flex flex-col gap-10">
      <section className="grid gap-6 md:grid-cols-4">
        <StatCard label="Pending reviews" value={overview.pending_stores} icon={Store} />
        <StatCard label="Live stores" value={overview.approved_stores} icon={Store} accent />
        <StatCard label="Shoppers" value={overview.shoppers} icon={Users} />
        <StatCard label="Total intents" value={overview.visit_intents_total} icon={Zap} />
      </section>

      <section id="stores" className="console-card overflow-hidden">
        <div className="border-b border-[var(--dash-border)] px-8 py-6">
          <h2 className="text-lg font-semibold [font-family:var(--font-fraunces)]">Store approvals</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[var(--dash-bg)]/60 text-[0.7rem] uppercase tracking-wider text-[var(--dash-mid)]">
              <tr>
                <th className="px-8 py-4">Store</th>
                <th className="px-4 py-4">Location</th>
                <th className="px-4 py-4">Tier</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-8 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {stores.map((s) => (
                <tr key={s.id} className="border-t border-[var(--dash-border)]">
                  <td className="px-8 py-4 font-semibold">{s.name}</td>
                  <td className="px-4 py-4 text-[var(--dash-mid)]">{s.location}</td>
                  <td className="px-4 py-4 capitalize">{s.subscription_tier}</td>
                  <td className="px-4 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${s.status === "approved" ? "bg-emerald-100 text-emerald-800" : s.status === "pending" ? "bg-amber-100 text-amber-800" : "bg-neutral-100"}`}>{s.status}</span>
                  </td>
                  <td className="px-8 py-4">
                    {s.status === "pending" && (
                      <div className="flex gap-2">
                        <button type="button" onClick={() => setStatus(s.id, "approved")} className="rounded-full bg-[var(--dash-accent)] px-4 py-1.5 text-xs font-bold text-white">Approve</button>
                        <button type="button" onClick={() => setStatus(s.id, "rejected")} className="rounded-full border px-4 py-1.5 text-xs font-bold">Reject</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="console-card p-8">
        <h2 className="text-lg font-semibold [font-family:var(--font-fraunces)]">User management</h2>
        <div className="mt-6 space-y-3">
          {ADMIN_USERS.map((u) => (
            <div key={u.id} className="flex items-center justify-between rounded-xl border border-[var(--dash-border)] px-5 py-4">
              <div>
                <p className="font-semibold">{u.name}</p>
                <p className="text-sm text-[var(--dash-mid)]">{u.email}</p>
              </div>
              <span className="rounded-full bg-[var(--dash-accent-soft)] px-3 py-1 text-xs font-bold capitalize text-[var(--dash-accent)]">{u.role}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="banners" className="console-card p-8">
        <h2 className="text-lg font-semibold [font-family:var(--font-fraunces)]">Banner promotions</h2>
        <p className="mt-2 text-sm text-[var(--dash-mid)]">Manage homepage hero banners and rotating offers.</p>
        <button type="button" onClick={() => toast.show("Banner editor — UI preview")} className="mt-6 rounded-full border border-[var(--dash-accent)] px-6 py-2 text-xs font-bold uppercase text-[var(--dash-accent)]">
          Create banner
        </button>
      </section>

      <section className="console-card p-8">
        <div className="flex items-center gap-3">
          <CreditCard className="size-6 text-[var(--dash-accent)]" />
          <div>
            <h2 className="text-lg font-semibold [font-family:var(--font-fraunces)]">Subscription revenue</h2>
            <p className="text-3xl font-semibold [font-family:var(--font-fraunces)]">₹{overview.revenue_mrr.toLocaleString("en-IN")}<span className="text-base font-normal text-[var(--dash-mid)]">/mo MRR</span></p>
          </div>
        </div>
      </section>
    </div>
  );
}
