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
};

export default function AdminPage() {
  const session = useMemo(loadDemoSession, []);
  const [overview, setOverview] = useState<{
    pending_stores: number;
    approved_stores: number;
    shoppers: number;
    visit_intents_total: number;
  } | null>(null);
  const [stores, setStores] = useState<Row[]>([]);
  const [msg, setMsg] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (session.role !== "admin" && session.role !== "super_admin") {
      setLoading(false);
      return;
    }
    setLoading(true);
    void Promise.all([
      apiGet<typeof overview>("/v1/admin/overview").then(setOverview),
      apiGet<{ stores: Row[] }>("/v1/admin/stores").then((d) => setStores(d.stores)),
    ])
      .catch(() => setMsg("Admin API unavailable."))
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

  if (session.role !== "admin" && session.role !== "super_admin") {
    return (
      <div className="rounded-2xl border border-[var(--dash-border)] bg-white p-12 text-center">
        <p>Use the admin persona on the sign-in desk.</p>
        <Link href="/login" className="mt-6 inline-flex text-[var(--dash-accent)] underline">
          Open sign-in →
        </Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex max-w-[1200px] flex-col gap-10">
        <div className="grid gap-6 md:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-28 rounded-[var(--radius-panel)]" />
          ))}
        </div>
        <Skeleton className="h-[420px] w-full rounded-[var(--radius-panel)]" />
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
            <p className="text-[0.82rem] text-[var(--dash-mid)]">Loading workspace metrics…</p>
          </div>
        )}
      </div>
      {overview && (
        <p className="text-[0.8rem] text-[var(--dash-mid)]">
          {session.role === "admin"
            ? "Platform operators can approve onboarding, moderate offers, and orchestrate homepage banners."
            : "You’re also a super admin — tier controls live on the super console."}
        </p>
      )}

      <section id="stores" className="console-card p-10">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold [font-family:var(--font-fraunces)]">Stores</h2>
            <p className="text-[0.82rem] text-[var(--dash-mid)]">Approve, reject, or park stores.</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-[0.85rem]">
            <thead className="text-[0.72rem] uppercase tracking-wide text-[var(--dash-mid)]">
              <tr>
                <th className="pb-3 font-medium">Name</th>
                <th className="pb-3 font-medium">Area</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Tier</th>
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
                  <td className="py-4 text-[var(--dash-mid)]">{store.subscription_tier}</td>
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
                      <button
                        type="button"
                        className="rounded-lg border border-[var(--dash-border)] px-3 py-[0.35rem] text-[0.74rem]"
                        onClick={() => void setStatus(store.id, "inactive")}
                      >
                        Flag inactive
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="banners" className="console-card border-dashed bg-[var(--dash-bg)]/35 p-10 text-[0.85rem] text-[var(--dash-mid)]">
        Banner auction lanes and promoted slots will map to the `homepage_banners` table once Supabase is
        wired. For now, shopper banners are fed from demo API data.
      </section>

      {msg && (
        <p className="text-center text-[0.82rem] font-medium text-[var(--dash-accent)]">{msg}</p>
      )}
    </div>
  );
}
