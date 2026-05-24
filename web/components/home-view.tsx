"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Eye, MapPin, Search, ShieldCheck, Sparkles, Star } from "lucide-react";
import { useMemo, useState } from "react";
import type { Banner, StoreCard } from "@/lib/types";
import { TRENDING_COLLECTIONS } from "@/data/mock";
import { PublicNav } from "@/components/public-nav";
import { PublicFooter } from "@/components/public-footer";
import { StorePreviewDrawer } from "@/components/store-preview-drawer";
import { useToast } from "@/components/toast-context";
import { easeOut, springSoft, useReducedMotionFlag } from "@/lib/motion-pref";
import { Skeleton } from "@/components/ui/skeleton";

const CATEGORY_PILLS = [
  "All",
  "Ethnic",
  "Streetwear",
  "Fusion",
  "Formals",
  "Accessories",
  "Denim",
  "Occasion",
];

function gradientClass(key: string) {
  switch (key) {
    case "b2":
      return "banner-b2";
    case "b3":
      return "banner-b3";
    case "b4":
      return "banner-b4";
    default:
      return "banner-b1";
  }
}

const testimonials = [
  {
    quote: "We saw three visit intents before noon on our first weekend live.",
    name: "Priya · Bacha Pride",
  },
  {
    quote: "Finally a window that feels as considered as our racks.",
    name: "Ray · WynnTribe",
  },
  {
    quote: "Discovery without the clutter of marketplaces — that's the point.",
    name: "Aisha · Pilot partner",
  },
];

type SortKey = "featured" | "az" | "za";

export function HomeView({
  initialStores,
  initialBanners,
}: {
  initialStores: StoreCard[];
  initialBanners: Banner[];
}) {
  const toast = useToast();
  const reduce = useReducedMotionFlag();
  const [stores] = useState(initialStores);
  const [banners] = useState(initialBanners);
  const [cat, setCat] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("featured");
  const [previewSlug, setPreviewSlug] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = stores.filter((s) => {
      const catOk = cat === "All" || (s.categories || []).includes(cat);
      const searchOk =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.location.toLowerCase().includes(q) ||
        (s.bio || "").toLowerCase().includes(q);
      return catOk && searchOk;
    });
    if (sort === "az") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "za") list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    return list;
  }, [stores, cat, query, sort]);

  async function triggerSearch() {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (cat !== "All") params.set("category", cat);
    window.location.href = `/discover?${params}`;
  }

  return (
    <div className="public-shell">
      <PublicNav />

      <section className="relative isolate overflow-hidden" id="discover">
        <div className="mesh-blob mesh-blob-a pointer-events-none" aria-hidden />
        <div className="mesh-blob mesh-blob-b pointer-events-none" aria-hidden />
        <div className="mesh-blob mesh-blob-c pointer-events-none" aria-hidden />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-[#0a0a0a]" />

        <div className="relative mx-auto grid max-w-[1220px] gap-14 px-5 pb-16 pt-12 md:grid-cols-[minmax(0,1.12fr)_minmax(280px,0.72fr)] md:gap-16 md:px-10 md:pb-24 md:pt-14 lg:gap-20">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduce ? { duration: 0 } : springSoft}
            className="flex flex-col"
          >
            <p className="mb-5 inline-flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[var(--brand-coral)]">
              <Sparkles className="size-3.5 opacity-90" strokeWidth={2} />
              Mysore&apos;s fashion discovery platform
            </p>
            <h1 className="max-w-[14ch] text-[clamp(2.55rem,6.8vw,4.85rem)] font-extrabold leading-[1.02] tracking-[-0.042em] text-[var(--ink)] [font-family:var(--font-syne),sans-serif]">
              Every store.
              <br />
              One <span className="text-[var(--brand-lime)]">window.</span>
            </h1>
            <p className="mt-7 max-w-[32rem] text-[1.05rem] leading-[1.65] text-[var(--muted)]">
              Discover what&apos;s new, on offer, and worth visiting — curated for footfall, not endless
              scrolling.
            </p>

            <div className="mt-10 flex max-w-[640px] flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex min-h-[3.25rem] flex-1 items-center gap-2 rounded-[var(--radius-pill)] border border-white/10 bg-[var(--charcoal)] p-1.5 pl-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <Search className="size-4 shrink-0 text-white/45" strokeWidth={2} />
                <input
                  className="min-w-0 flex-1 bg-transparent py-2.5 text-[0.92rem] text-white outline-none placeholder:text-white/40"
                  placeholder="Streetwear, ethnic, kurtis, bags…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && void triggerSearch()}
                />
                <motion.button
                  type="button"
                  whileTap={reduce ? undefined : { scale: 0.97 }}
                  className="shrink-0 rounded-[var(--radius-pill)] bg-[var(--brand-lime)] px-7 py-2.5 text-[0.85rem] font-semibold text-[#111] shadow-[0_8px_28px_-8px_rgba(198,255,0,0.5)]"
                  onClick={() => void triggerSearch()}
                >
                  Search
                </motion.button>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-[0.78rem] text-[var(--soft)]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-medium text-white/60 shadow-sm backdrop-blur-sm">
                <ShieldCheck className="size-3.5 text-emerald-700/80" strokeWidth={2} />
                Partner stores vetted
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-medium text-white/60 shadow-sm backdrop-blur-sm">
                Live in Mysore · Expanding soon
              </span>
            </div>

            <div className="mt-8 -mx-1 flex gap-2 overflow-x-auto pb-2 pt-1 [scrollbar-width:none] md:flex-wrap md:overflow-visible [&::-webkit-scrollbar]:hidden">
              {CATEGORY_PILLS.map((c) => {
                const active = c === cat;
                return (
                  <motion.button
                    key={c}
                    type="button"
                    layout
                    whileTap={reduce ? undefined : { scale: 0.97 }}
                    className="shrink-0 rounded-[var(--radius-pill)] px-[1.05rem] py-2.5 text-[0.8rem] font-semibold transition-shadow"
                    style={{
                      background: active ? "var(--brand-lime)" : "var(--charcoal)",
                      color: active ? "#111" : "#fff",
                      boxShadow: active ? "0 10px 32px -10px rgba(198,255,0,0.45)" : "none",
                    }}
                    onClick={() => setCat(c)}
                  >
                    {c}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={reduce ? { duration: 0 } : { ...springSoft, delay: 0.06 }}
            className="relative flex flex-col justify-center"
          >
            <div className="relative overflow-hidden rounded-[var(--radius-xl)] border border-white/10 bg-[#141414]/90 p-6 shadow-[var(--shadow-lift)] backdrop-blur-xl md:p-8">
              <div className="absolute -right-8 -top-8 size-32 rounded-full bg-[var(--brand-lime)]/15 blur-2xl" />
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[var(--brand-lime)]">
                This week on BAZZR
              </p>
              <p className="mt-4 text-2xl font-bold leading-snug tracking-tight text-white [font-family:var(--font-syne)]">
                New drops mapped to real aisles — not warehouses.
              </p>
              <ul className="mt-8 space-y-4 text-[0.88rem] text-white/65">
                {[
                  "Intent signals routed to stores in real time.",
                  "No cart noise — browse, DM, walk in.",
                  "Offers that respect seasonality — not algo spam.",
                ].map((t) => (
                  <li key={t} className="flex gap-3 leading-relaxed">
                    <span className="mt-1.5 inline-block size-1.5 shrink-0 rounded-full bg-[var(--brand-lime)]" />
                    {t}
                  </li>
                ))}
              </ul>
              <Link
                href="#stores"
                className="group mt-10 inline-flex items-center gap-2 text-[0.86rem] font-semibold text-[var(--brand-lime)] hover:underline"
              >
                Explore stores
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Live offers */}
      <section className="mx-auto max-w-[1220px] px-5 pb-20 md:px-10" id="offers">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-[1.35rem] font-bold tracking-tight text-white [font-family:var(--font-syne)] md:text-[1.5rem]">
              Live offers
            </h2>
            <p className="mt-2 max-w-md text-[0.9rem] text-white/50">
              Rotating windows from stores with active promos — urgency sorted by expiry in the API.
            </p>
          </div>
          <button
            type="button"
            className="self-start text-[0.84rem] font-medium text-white/45 underline decoration-white/15 underline-offset-[6px] transition-colors hover:text-white"
          >
            See all →
          </button>
        </div>

        {banners.length === 0 && stores.length === 0 && (
          <div className="flex gap-4 overflow-x-auto pb-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-[156px] min-w-[288px] shrink-0 rounded-2xl" />
            ))}
          </div>
        )}

        <div className="-mx-1 flex gap-5 overflow-x-auto px-1 pb-4 [-ms-overflow-style:none] [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
          {(banners.length ? banners : []).map((b, i) => (
            <motion.div
              key={b.id}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: reduce ? 0 : i * 0.06, duration: 0.4, ease: easeOut }}
              className="min-w-[min(100vw-2.5rem,300px)] shrink-0 md:min-w-[280px] md:flex-1"
            >
              <Link
                href={`/stores/${b.store_slug || b.store_id}`}
                className={`group relative flex h-[158px] flex-col justify-end overflow-hidden rounded-[var(--radius-lg)] p-7 shadow-[var(--shadow-lift)] ring-1 ring-black/[0.04] transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] hover:ring-black/[0.07] md:h-[168px] ${gradientClass(b.gradient)}`}
              >
                <span className="relative z-[1] text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-white/72">
                  {b.store_name} — {b.category}
                </span>
                <span className="relative z-[1] mt-2 text-[1.22rem] font-extrabold leading-[1.15] tracking-tight text-white [font-family:var(--font-syne)]">
                  {b.headline}
                </span>
                <span className="relative z-[1] mt-1.5 max-w-[240px] text-[0.8rem] leading-snug text-white/72">
                  {b.subline}
                </span>
                <motion.span
                  className="relative z-[1] mt-4 inline-flex items-center gap-2 text-[0.78rem] font-semibold text-white/90 opacity-0 transition-opacity group-hover:opacity-100"
                  whileHover={reduce ? undefined : { x: 2 }}
                >
                  View store <ArrowRight className="size-3.5" />
                </motion.span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stores */}
      <section className="mx-auto max-w-[1220px] px-5 pb-12 md:px-10" id="stores">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-[1.35rem] font-bold tracking-tight text-white [font-family:var(--font-syne)] md:text-[1.5rem]">
              Stores near you
            </h2>
            <p className="mt-2 max-w-xl text-[0.9rem] text-white/50">
              Premium cards, tactile hovers — tap quick view without leaving discovery.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <label className="sr-only" htmlFor="sort-stores">
              Sort stores
            </label>
            <select
              id="sort-stores"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="rounded-[var(--radius-pill)] border border-white/10 bg-white/5 px-4 py-2.5 text-[0.82rem] font-semibold text-white shadow-sm outline-none transition-shadow focus:ring-2 focus:ring-[var(--brand-lime)]/50"
            >
              <option value="featured">Featured order</option>
              <option value="az">Name A–Z</option>
              <option value="za">Name Z–A</option>
            </select>
            <button
              type="button"
              className="text-[0.84rem] font-medium text-white/45 underline decoration-white/15 underline-offset-[6px] transition-colors hover:text-white"
              onClick={() => toast.show("More stores joining soon on BAZZR.")}
            >
              View all stores →
            </button>
          </div>
        </div>

        {filtered.length === 0 && stores.length === 0 && (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(258px,1fr))] gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="overflow-hidden rounded-[var(--radius-lg)] border border-white/8 bg-[#141414] p-5 shadow-[var(--shadow-soft)]">
                <Skeleton className="aspect-[16/11] w-full rounded-[var(--radius-md)]" />
                <Skeleton className="mt-5 h-5 w-3/5" />
                <Skeleton className="mt-3 h-3 w-full" />
                <Skeleton className="mt-2 h-3 w-4/5" />
              </div>
            ))}
          </div>
        )}

        <motion.div layout className="grid grid-cols-[repeat(auto-fill,minmax(268px,1fr))] gap-6 xl:gap-8">
            {filtered.map((s) => {
              const topOffer = s.offers?.[0];
              return (
                <motion.article
                  key={s.slug}
                  layout
                  initial={reduce ? { opacity: 1 } : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-24px" }}
                  transition={{ duration: 0.38, ease: easeOut }}
                  className="group relative"
                >
                  <Link
                    href={`/stores/${s.slug}`}
                    className="relative block overflow-hidden rounded-[var(--radius-lg)] border border-white/[0.08] bg-[#141414] shadow-[var(--shadow-soft)] ring-0 transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)]"
                  >
                    <div className="relative aspect-[16/10.5] overflow-hidden bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-950">
                      {s.cover_url ? (
                        <Image
                          src={s.cover_url}
                          alt=""
                          fill
                          className="object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-5xl text-white/25">✦</div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-80" />
                    </div>
                    <div className="space-y-3 px-6 pb-6 pt-5">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-[1.05rem] font-bold leading-tight text-white [font-family:var(--font-syne)]">
                          {s.name}
                        </h3>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-[0.78rem] text-white/50">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="size-3.5 opacity-80" strokeWidth={2} />
                          {s.location}
                        </span>
                        <span className="rounded-[var(--radius-pill)] bg-[var(--brand-lime)]/20 px-2.5 py-0.5 text-[0.66rem] font-bold uppercase tracking-wide text-[var(--brand-lime)]">
                          {s.categories?.[0]}
                        </span>
                      </div>
                      <p className="line-clamp-2 text-[0.82rem] leading-relaxed text-white/55">{s.bio}</p>
                      {topOffer && (
                        <div className="inline-flex w-fit items-center rounded-[var(--radius-pill)] border border-[var(--brand-coral)]/25 bg-[var(--brand-coral)]/8 px-3 py-1.5 text-[0.72rem] font-semibold text-[var(--brand-coral)]">
                          {topOffer.title}
                        </div>
                      )}
                    </div>
                  </Link>
                  <motion.button
                    type="button"
                    aria-label={`Quick view ${s.name}`}
                    whileHover={reduce ? undefined : { scale: 1.06 }}
                    whileTap={reduce ? undefined : { scale: 0.95 }}
                    className="absolute right-4 top-4 z-20 flex size-10 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white shadow-lg backdrop-blur-md transition-colors hover:bg-black/50"
                    onClick={(e) => {
                      e.preventDefault();
                      setPreviewSlug(s.slug);
                    }}
                  >
                    <Eye className="size-[18px]" strokeWidth={2} />
                  </motion.button>
                </motion.article>
              );
            })}
        </motion.div>
      </section>

      {/* Trending collections */}
      <section className="mx-auto max-w-[1220px] px-5 pb-20 md:px-10">
        <h2 className="text-[1.35rem] font-bold tracking-tight text-white [font-family:var(--font-syne)] md:text-[1.5rem]">
          Trending collections
        </h2>
        <p className="mt-2 text-[0.9rem] text-white/50">Curated edits from Mysore&apos;s best storefronts.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {TRENDING_COLLECTIONS.map((c, i) => (
            <motion.div
              key={c.id}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: reduce ? 0 : i * 0.08 }}
              className="group relative overflow-hidden rounded-2xl border border-white/8"
            >
              <div className="relative aspect-[16/10]">
                <Image src={c.image} alt="" fill className="object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 p-6">
                  <p className="text-xl font-bold text-white [font-family:var(--font-syne)]">{c.title}</p>
                  <p className="mt-1 text-sm text-white/60">{c.subtitle} · {c.count} pieces</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t border-white/[0.08] bg-[#080808] py-20 md:py-28">
        <div className="mx-auto max-w-[1220px] px-5 md:px-10">
          <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h2 className="text-[1.35rem] font-bold tracking-tight text-white [font-family:var(--font-syne)] md:text-[1.5rem]">
              Trusted by shop floors
            </h2>
            <div className="flex items-center gap-1 text-amber-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-5 fill-current" strokeWidth={0} />
              ))}
              <span className="ml-2 text-[0.85rem] font-medium text-[var(--muted)]">Pilot cohort</span>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <motion.figure
                key={t.name}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: reduce ? 0 : i * 0.08, duration: 0.45, ease: easeOut }}
                className="flex h-full flex-col rounded-[var(--radius-lg)] border border-white/8 bg-white/[0.03] p-8 backdrop-blur-sm"
              >
                <blockquote className="flex-1 text-[0.95rem] leading-relaxed text-white/85">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-white/40">
                  {t.name}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-[1220px] px-5 py-20 md:px-10">
        <div className="relative overflow-hidden rounded-3xl border border-[var(--brand-lime)]/20 bg-gradient-to-br from-[#141414] to-[#0a0a0a] px-8 py-16 text-center md:px-16">
          <div className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-[var(--brand-lime)]/10 blur-3xl" />
          <h2 className="relative text-3xl font-extrabold text-white [font-family:var(--font-syne)] md:text-4xl">
            Own a store? Get discovered.
          </h2>
          <p className="relative mx-auto mt-4 max-w-lg text-white/55">
            Join Mysore&apos;s fashion discovery platform — showcase offers, track shopper intent, grow footfall.
          </p>
          <Link
            href="/onboarding"
            className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--brand-lime)] px-8 py-3.5 text-sm font-semibold text-[#111] shadow-[0_12px_40px_-12px_rgba(198,255,0,0.5)]"
          >
            List your store <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <PublicFooter />

      <StorePreviewDrawer slug={previewSlug} onClose={() => setPreviewSlug(null)} />
    </div>
  );
}
