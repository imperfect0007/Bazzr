"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { apiGet, apiMutate } from "@/lib/api";
import { loadDemoSession } from "@/lib/demo-session";
import { Skeleton } from "@/components/ui/skeleton";

type Row = {
  id: string;
  name: string;
  slug: string;
  location: string;
  status: string;
  subscription_tier: string;
  trial_ends_at: string | null;
};

const TIERS = ["free", "spotlight", "amplify"];

export default function SuperAdminPage() {
  const session = useMemo(loadDemoSession, []);
  const [overview, setOverview] = useState<{
    pending_stores: number;
    approved_stores: number;
    shoppers: number;
    visit_intents_total: number;
  } | null>(null);
  const [stores, setStores] = useState<Row[]>([]);
  const [audit, setAudit] = useState<{ last_actions: unknown[]; note?: string } | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (session.role !== "super_admin") {
      setLoading(false);
      return;
    }
    setLoading(true);
    void Promise.all([
      apiGet<typeof overview>("/v1/admin/overview").then(setOverview),
      apiGet<{ stores: Row[] }>("/v1/admin/stores").then((d) => setStores(d.stores)),
      apiGet<{ last_actions: unknown[]; note?: string }>("/v1/super/audit").then(setAudit),
    ])
      .catch(() => setMsg("Super admin API unavailable."))
      .finally(() => setLoading(false));
  }, [session.role]);

  async function setStatus(id: string, status: string) {
    try {
      await apiMutate(`/v1/admin/stores/${id}/status`, "PATCH", { status });
      setStores((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
      setMsg(`Store ${status}`);
    } catch {
      setMsg("Update failed");
    }
  }

  async function setTier(id: string, tier: string) {
    try {
      await apiMutate(`/v1/admin/stores/${id}/tier`, "PATCH", { subscription_tier: tier });
      setStores((prev) =>
        prev.map((s) => (s.id === id ? { ...s, subscription_tier: tier } : s))
      );
      setMsg("Tier updated");
    } catch {
      setMsg("Tier update failed");
    }
  }

  if (session.role !== "super_admin") {
    return (
      <div className="console-card px-12 py-16 text-center">
        <p className="font-semibold">Super admin mode is gated.</p>
        <Link href="/login" className="mt-6 inline-flex text-[var(--dash-accent)] underline">
          Elevate session →
        </Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex max-w-[1280px] flex-col gap-10">
        <div className="grid gap-6 md:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-28 rounded-[var(--radius-panel)]" />
          ))}
        </div>
        <Skeleton className="h-[480px] w-full rounded-[var(--radius-panel)]" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-10">
      <div className="grid gap-6 md:grid-cols-4">
        {overview ? (
          <>
            {[
              ["Pending reviews", overview.pending_stores],
              ["Live stores", overview.approved_stores],
              ["Shoppers tracked", overview.shoppers],
              ["Intents (demo)", overview.visit_intents_total],
            ].map(([label, val]) => (
              <motion.div
                key={String(label)}
                whileHover={{ y: -3 }}
                className="console-card px-8 py-8"
              >
                <p className="text-[0.72rem] uppercase tracking-[0.06em] text-[var(--dash-mid)]">
                  {label}
                </p>
                <p className="mt-3 text-3xl font-semibold text-[var(--dash-ink)] [font-family:var(--font-fraunces)]">
                  {String(val)}
                </p>
              </motion.div>
            ))}
          </>
        ) : (
          <div className="rounded-xl border border-[var(--dash-border)] bg-white p-6 md:col-span-4">
            <p className="text-[0.82rem] text-[var(--dash-mid)]">Loading super metrics…</p>
          </div>
        )}
      </div>

      <section id="stores" className="console-card p-10">
        <div className="mb-6">
          <h2 className="text-lg font-semibold [font-family:var(--font-fraunces)]">Operator control</h2>
          <p className="text-[0.82rem] text-[var(--dash-mid)]">
            Approve storefronts, toggle tiers, and monitor pilot health.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] border-collapse text-left text-[0.85rem]">
            <thead className="text-[0.72rem] uppercase tracking-wide text-[var(--dash-mid)]">
              <tr>
                <th className="pb-3 font-medium">Name</th>
                <th className="pb-3 font-medium">Location</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Tier</th>
                <th className="pb-3 font-medium">Trial</th>
                <th className="pb-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {stores.map((store) => (
                <tr key={store.id} className="border-t border-[var(--dash-border)] transition-colors hover:bg-[var(--dash-bg)]/70">
                  <td className="py-4 font-semibold">{store.name}</td>
                  <td className="py-4 text-[var(--dash-mid)]">{store.location}</td>
                  <td className="py-4">
                    <span className="rounded-full bg-[var(--dash-accent-soft)] px-3 py-[0.08rem] text-[0.7rem] font-semibold uppercase tracking-wide text-[var(--dash-accent)]">
                      {store.status}
                    </span>
                  </td>
                  <td className="py-4">
                    <select
                      className="rounded-lg border border-[var(--dash-border)] bg-[var(--dash-bg)] px-3 py-2 text-[0.8rem] font-semibold text-[var(--dash-ink)]"
                      value={store.subscription_tier}
                      onChange={(e) => void setTier(store.id, e.target.value)}
                    >
                      {TIERS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-4 text-[0.78rem] text-[var(--dash-mid)]">
                    {store.trial_ends_at
                      ? new Date(store.trial_ends_at).toLocaleDateString()
                      : "—"}
                  </td>
                  <td className="py-4">
                    <div className="flex flex-wrap justify-end gap-2">
                      <button
                        type="button"
                        className="rounded-lg border border-[var(--dash-border)] px-3 py-[0.35rem] text-[0.74rem] font-semibold"
                        onClick={() => void setStatus(store.id, "approved")}
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        className="rounded-lg border border-[var(--dash-border)] px-3 py-[0.35rem] text-[0.74rem] font-semibold text-[var(--dash-accent2)]"
                        onClick={() => void setStatus(store.id, "rejected")}
                      >
                        Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="tier" className="grid gap-6 lg:grid-cols-2">
        <div className="console-card p-8">
          <h3 className="text-base font-semibold [font-family:var(--font-fraunces)]">Revenue levers</h3>
          <p className="mt-3 text-[0.85rem] text-[var(--dash-mid)]">
            Spotlight unlocks drop calendar + deeper analytics. Amplify unlocks subscriber blast composer.
            These toggles sync to `subscription_tier` in Supabase once billing webhooks land.
          </p>
        </div>
        <div className="console-card p-8">
          <h3 className="text-base font-semibold [font-family:var(--font-fraunces)]">Guided pilots</h3>
          <p className="mt-3 text-[0.85rem] text-[var(--dash-mid)]">
            First 15 partner stores inherit a 30-day comped window. Track `trial_ends_at` to trigger day-25
            nudges from your CRM.
          </p>
        </div>
      </section>

      <section id="audit" className="console-card border-dashed bg-[var(--dash-bg)]/40 p-10">
        <h3 className="text-base font-semibold [font-family:var(--font-fraunces)]">Immutable audit stream</h3>
        <p className="mt-3 text-[0.85rem] text-[var(--dash-mid)]">
          {audit?.note || "Wire this to Supabase `audit_events` for SOC2 readiness."}
        </p>
        <pre className="mt-6 max-h-64 overflow-auto rounded-xl bg-[#111] p-4 text-[0.72rem] text-emerald-200">
          {JSON.stringify(audit?.last_actions || [], null, 2)}
        </pre>
      </section>

      {msg && (
        <p className="text-center text-[0.82rem] font-medium text-[var(--dash-accent)]">{msg}</p>
      )}
    </div>
  );
}
