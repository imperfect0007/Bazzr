"use client";

import { motion } from "framer-motion";
import { BellRing, Layers, RadioTower, ScanLine, Zap } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { apiGet } from "@/lib/api";
import { loadDemoSession } from "@/lib/demo-session";
import { Sparkline } from "@/components/ui/sparkline";
import { Skeleton } from "@/components/ui/skeleton";
import { useReducedMotionFlag } from "@/lib/motion-pref";

function intentBadge(type: string) {
  const base =
    "rounded-[var(--radius-pill)] px-3 py-[0.08rem] text-[0.65rem] font-semibold uppercase tracking-[0.12em]";
  if (type === "visit") return `${base} bg-emerald-600/12 text-emerald-800`;
  if (type === "wishlist") return `${base} bg-[#e8effb] text-[#1e4fad]`;
  if (type === "alert") return `${base} bg-amber-100/90 text-[var(--dash-warn)]`;
  return `${base} bg-white text-[var(--dash-mid)]`;
}

type Summary = {
  store: {
    id: string;
    name: string;
    subscription_tier: string;
    trial_ends_at: string | null;
  };
  stats: {
    visit_intents_7d: number;
    wishlist_7d: number;
    alert_subscribers_7d: number;
    offer_views_7d: number;
    catalog_taps_7d: number;
  };
  recent_intents: { id: string; type: string; created_at: string }[];
  offers: {
    id: string;
    title: string;
    active: boolean;
    expires_at: string;
  }[];
  catalog_count: number;
  drops: { id: string; name: string; starts_at: string }[];
};

function DashboardSkeleton() {
  return (
    <div className="flex flex-col gap-10">
      <Skeleton className="h-20 w-full rounded-[var(--radius-panel)]" />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-36 rounded-[var(--radius-panel)]" />
        ))}
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        <Skeleton className="h-80 rounded-[var(--radius-panel)]" />
        <Skeleton className="h-80 rounded-[var(--radius-panel)]" />
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const session = useMemo(loadDemoSession, []);
  const reduce = useReducedMotionFlag();
  const [data, setData] = useState<Summary | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (session.role !== "store_owner") {
      setLoading(false);
      return;
    }
    setLoading(true);
    apiGet<Summary>("/v1/dashboard/summary")
      .then(setData)
      .catch(() => setErr("Could not load dashboard. Is the API running?"))
      .finally(() => setLoading(false));
  }, [session.role]);

  if (session.role !== "store_owner") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="console-card px-12 py-16 text-center"
      >
        <RadioTower className="mx-auto size-14 text-[var(--dash-accent)] opacity-55" strokeWidth={1.25} />
        <p className="mx-auto mt-8 max-w-sm text-[0.96rem] font-medium leading-relaxed text-[var(--dash-ink)]">
          Sign in as a store to unlock the SaaS cockpit.
        </p>
        <Link
          href="/login"
          className="mt-10 inline-flex rounded-[var(--radius-pill)] bg-[var(--dash-accent)] px-9 py-3.5 text-[0.82rem] font-semibold tracking-tight text-white shadow-[0_16px_40px_-20px_var(--dash-accent)]"
        >
          Go to sign-in
        </Link>
      </motion.div>
    );
  }

  if (loading || (!data && !err)) return <DashboardSkeleton />;

  if (err || !data) {
    return (
      <div className="console-card px-12 py-16 text-center text-[0.9rem] font-medium text-[var(--dash-mid)]">
        {err || "Unavailable"}
      </div>
    );
  }

  const cards = [
    {
      label: "Visit intents (7d)",
      value: data.stats.visit_intents_7d,
      accent: true,
      Icon: Zap,
      hint: "+ footfall runway",
    },
    {
      label: "Wishlist saves (7d)",
      value: data.stats.wishlist_7d,
      accent: false,
      Icon: Layers,
      hint: "Re-eng candidates",
    },
    {
      label: "Offer impressions (7d)",
      value: data.stats.offer_views_7d,
      accent: false,
      Icon: BellRing,
      hint: "Top-of-window reach",
    },
    {
      label: "Catalog taps (7d)",
      value: data.stats.catalog_taps_7d,
      accent: false,
      Icon: ScanLine,
    },
  ];

  return (
    <div className="flex max-w-[1400px] flex-col gap-12">
      <motion.div
        initial={reduce ? undefined : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="console-card flex flex-wrap items-center gap-6 border-amber-200/80 bg-[linear-gradient(120deg,var(--dash-warn-soft),#ffffff)] px-7 py-6 text-[0.78rem] font-medium leading-relaxed text-[var(--dash-warn)]"
      >
        <div className="flex size-14 items-center justify-center rounded-2xl border border-white/70 bg-white/90 text-amber-600 shadow-inner">
          <Zap className="size-7" strokeWidth={1.75} />
        </div>
        <div className="min-w-[220px] flex-1">
          <strong className="mr-4 block uppercase tracking-[0.1em]">Trial spotlight</strong>
          {(data.store.trial_ends_at &&
            `Active window · ends ${new Date(data.store.trial_ends_at).toLocaleDateString()}.`)
            || `You are on sustained pricing in demo mode — ${data.store.name}.`}
        </div>
      </motion.div>

      <section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 xl:gap-8">
          {cards.map((c, i) => (
            <motion.div
              key={c.label}
              initial={reduce ? undefined : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: reduce ? 0 : i * 0.05 }}
              className={[
                "console-card group relative overflow-hidden px-7 py-7 transition-shadow hover:shadow-[var(--shadow-lift)]",
                c.accent
                  ? "border-[var(--dash-accent)]/40 bg-[linear-gradient(145deg,var(--dash-accent),#1a3d2f)] text-white"
                  : "",
              ].join(" ")}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p
                    className={[
                      "text-[0.68rem] font-semibold uppercase tracking-[0.11em]",
                      c.accent ? "text-white/65" : "text-[var(--dash-mid)]",
                    ].join(" ")}
                  >
                    {c.label}
                  </p>
                  <p
                    className={[
                      "mt-4 text-4xl font-semibold tracking-tight [font-family:var(--font-fraunces)]",
                      c.accent ? "text-white" : "text-[var(--dash-ink)]",
                    ].join(" ")}
                  >
                    {c.value}
                  </p>
                  <p
                    className={[
                      "mt-3 text-[0.72rem] font-medium",
                      c.accent ? "text-white/75" : "text-[var(--dash-mid)]",
                    ].join(" ")}
                  >
                    {c.hint}
                  </p>
                </div>
                <c.Icon
                  className={[
                    "size-12 rounded-2xl border p-2.5",
                    c.accent
                      ? "border-white/20 bg-white/10 text-white"
                      : "border-[var(--dash-border)] bg-[var(--dash-bg)] text-[var(--dash-accent)]",
                  ].join(" ")}
                  strokeWidth={1.5}
                />
              </div>
              <div className="mt-6 h-9 w-full opacity-90">
                <Sparkline value={c.value} className="w-full" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        <div id="notifications" className="console-card flex flex-col p-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--dash-border)] pb-6">
            <div>
              <h2 className="flex items-center gap-2 font-[family-name:var(--font-fraunces)] text-lg font-semibold text-[var(--dash-ink)]">
                <BellRing className="size-5 text-[var(--dash-accent)]" strokeWidth={1.75} />
                Signal center
              </h2>
              <p className="mt-2 text-[0.82rem] text-[var(--dash-mid)]">
                Intent stream — realtime routing to your aisle team.
              </p>
            </div>
          </div>
          <div className="flex max-h-[480px] flex-col gap-0 overflow-y-auto pr-3">
            {data.recent_intents.length === 0 && (
              <div className="rounded-xl border border-dashed border-[var(--dash-border)] bg-[var(--dash-bg)]/60 px-6 py-14 text-center text-[0.88rem] text-[var(--dash-mid)]">
                Signals appear once shoppers pulse intent CTAs from your storefront.
              </div>
            )}
            {data.recent_intents.map((intent, idx) => (
              <motion.div
                key={`${intent.id}-${intent.created_at}`}
                initial={reduce ? undefined : { opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: reduce ? 0 : idx * 0.04 }}
                className="flex gap-5 border-l-2 border-[var(--dash-border)] py-6 pl-6 first:pt-0 last:pb-0"
              >
                <span className="relative mt-1 flex size-2.5 shrink-0 rounded-full bg-[var(--dash-accent)] shadow-[0_0_12px_color-mix(in_srgb,var(--dash-accent)_40%,transparent)]" />
                <div className="min-w-0 flex-1">
                  <span className={intentBadge(intent.type)}>{intent.type}</span>
                  <p className="mt-3 text-[0.9rem] font-semibold text-[var(--dash-ink)]">
                    Shopper heartbeat
                  </p>
                  <p className="mt-2 text-[0.78rem] leading-relaxed text-[var(--dash-mid)]">
                    Lightweight demo token attribution — hydrate with Supabase profile IDs soon.
                  </p>
                  <p className="mt-4 text-[0.72rem] font-medium uppercase tracking-[0.1em] text-[var(--dash-mid)]">
                    {new Date(intent.created_at).toLocaleString()}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div id="drops" className="console-card p-8">
          <h2 className="font-[family-name:var(--font-fraunces)] text-lg font-semibold text-[var(--dash-ink)]">
            Drop calendar & campaigns
          </h2>
          <p className="mt-2 text-[0.82rem] text-[var(--dash-mid)]">
            Premium cadences that sync with Spotlight + Amplify delivery.
          </p>
          {data.drops.length === 0 && (
            <p className="mt-10 rounded-xl border border-[var(--dash-border)] bg-[var(--dash-bg)]/50 px-5 py-10 text-[0.86rem] text-[var(--dash-mid)]">
              Spotlight unlocks countdown surfaces — Amplify activates subscriber pings.
            </p>
          )}
          {data.drops.map((drop) => (
            <motion.article
              key={drop.id}
              layout
              className="console-card mt-8 border-transparent bg-[linear-gradient(120deg,var(--dash-accent-soft),#ffffff)] p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-8">
                <div>
                  <p className="font-[family-name:var(--font-fraunces)] text-xl font-semibold text-[var(--dash-ink)]">
                    {drop.name}
                  </p>
                  <p className="mt-4 max-w-[32ch] text-[0.82rem] leading-relaxed text-[var(--dash-mid)]">
                    Drops broadcast to subscribed shoppers — tie creative to catalog refreshes here.
                  </p>
                </div>
                <span className="rounded-[var(--radius-pill)] bg-[var(--dash-accent)] px-6 py-2.5 text-[0.75rem] font-bold uppercase tracking-[0.1em] text-white shadow-inner">
                  {new Date(drop.starts_at).toLocaleDateString()}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="offers" className="console-card p-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="font-[family-name:var(--font-fraunces)] text-lg font-semibold text-[var(--dash-ink)]">
              Offer orchestration
            </h2>
            <p className="mt-3 max-w-xl text-[0.85rem] text-[var(--dash-mid)]">
              Editorial cards mirrored on your storefront — moderation hooks land in Amplify tooling.
            </p>
          </div>
          <motion.button
            type="button"
            whileHover={reduce ? undefined : { scale: 1.03 }}
            className="rounded-[var(--radius-pill)] border border-[var(--dash-accent)] px-8 py-2.5 text-[0.8rem] font-semibold uppercase tracking-[0.06em] text-[var(--dash-accent)]"
          >
            New offer
          </motion.button>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {data.offers.map((offer, i) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--dash-border)] bg-white px-8 py-7 shadow-[var(--shadow-soft)] transition-[transform] hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]"
            >
              <div>
                <p className="text-[1.02rem] font-semibold text-[var(--dash-ink)]">{offer.title}</p>
                <p className="mt-4 text-[0.78rem] font-medium uppercase tracking-[0.1em] text-[var(--dash-mid)]">
                  Ends {new Date(offer.expires_at).toLocaleDateString()}
                </p>
              </div>
              <div className="mt-8 flex items-center gap-5">
                <span className="rounded-[var(--radius-pill)] bg-[var(--dash-accent-soft)] px-5 py-1.5 text-[0.7rem] font-bold uppercase tracking-[0.1em] text-[var(--dash-accent)]">
                  {offer.active ? "Broadcasting live" : "Paused"}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="catalog" className="console-card p-10">
        <div className="flex flex-wrap items-center justify-between gap-8 border-b border-[var(--dash-border)] pb-8">
          <div>
            <h2 className="font-[family-name:var(--font-fraunces)] text-lg font-semibold text-[var(--dash-ink)]">
              Catalog ingestion
            </h2>
            <p className="mt-3 max-w-xl text-[0.85rem] text-[var(--dash-mid)]">
              {(data.catalog_count || 0) + " "}images live on storefront. Drag-and-drop uploader attaches to Supabase
              buckets in rollout two.
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.03 }}
            type="button"
            className="rounded-[var(--radius-pill)] bg-[var(--dash-ink)] px-10 py-3 text-[0.8rem] font-semibold uppercase tracking-[0.05em] text-white"
          >
            Upload visuals
          </motion.button>
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {["Queued", "Live", "Flagged"].map((label) => (
            <div key={label} className="rounded-[var(--radius-lg)] border border-dashed border-[var(--dash-border)] bg-[var(--dash-bg)]/40 px-5 py-10 text-center">
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.15em] text-[var(--dash-mid)]">{label}</p>
              <p className="mt-4 font-[family-name:var(--font-fraunces)] text-3xl font-semibold text-[var(--dash-ink)]">
                {label === "Live" ? data.catalog_count : "—"}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="alerts" className="console-card px-10 py-12">
        <h2 className="font-[family-name:var(--font-fraunces)] text-lg font-semibold text-[var(--dash-ink)]">
          Amplify broadcaster
        </h2>
        <p className="mt-4 max-w-xl text-[0.86rem] leading-relaxed text-[var(--dash-mid)]">
          Compose WhatsApp fan-outs against subscriber shards — previews echo here before send.
          <span className="mt-3 block rounded-[var(--radius-md)] border border-[var(--dash-border)] bg-[var(--dash-bg)]/60 px-5 py-4 text-[0.8rem] text-[var(--dash-mid)]">
            Subscriber pool (7d rolling):{" "}
            <strong className="text-[var(--dash-ink)]">{data.stats.alert_subscribers_7d}</strong>
          </span>
        </p>
      </section>

      <section id="settings" className="console-card px-10 py-12">
        <h2 className="font-[family-name:var(--font-fraunces)] text-lg font-semibold text-[var(--dash-ink)]">
          Storefront settings
        </h2>
        <p className="mt-5 max-w-2xl text-[0.86rem] leading-relaxed text-[var(--dash-mid)]">
          Typography, taxation copy, WhatsApp failover, spotlight merchandising lanes — unify here once onboarding
          hardens beyond demo headers.
        </p>
      </section>
    </div>
  );
}
