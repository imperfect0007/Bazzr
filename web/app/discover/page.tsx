"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal } from "lucide-react";
import { PublicNav } from "@/components/public-nav";
import { PublicFooter } from "@/components/public-footer";
import { StoreCardGrid } from "@/components/store-card";
import { StorePreviewDrawer } from "@/components/store-preview-drawer";
import { BANNERS, CATEGORIES, LOCALITIES, getStoreCards } from "@/data/mock";
import { useToast } from "@/components/toast-context";
import { Input } from "@/components/ui/input";

type SortKey = "featured" | "az" | "za" | "offers";

function gradientClass(key: string) {
  return key === "b2" ? "banner-b2" : key === "b3" ? "banner-b3" : key === "b4" ? "banner-b4" : "banner-b1";
}

export default function DiscoverPage() {
  const toast = useToast();
  const stores = getStoreCards();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [locality, setLocality] = useState("All areas");
  const [priceBand, setPriceBand] = useState("any");
  const [sort, setSort] = useState<SortKey>("featured");
  const [previewSlug, setPreviewSlug] = useState<string | null>(null);
  const [saved, setSaved] = useState<Set<string>>(new Set(["bacha-pride"]));

  const filtered = useMemo(() => {
    let list = stores.filter((s) => {
      const q = query.toLowerCase();
      const catOk = category === "All" || s.categories.includes(category);
      const locOk = locality === "All areas" || s.location === locality;
      const searchOk = !q || `${s.name} ${s.location} ${s.bio}`.toLowerCase().includes(q);
      const priceOk = priceBand === "any" || (priceBand === "offers" ? (s.offers?.length ?? 0) > 0 : true);
      return catOk && locOk && searchOk && priceOk;
    });
    if (sort === "az") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "za") list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    if (sort === "offers") list = [...list].sort((a, b) => (b.offers?.length ?? 0) - (a.offers?.length ?? 0));
    return list;
  }, [stores, query, category, locality, priceBand, sort]);

  function toggleSave(slug: string) {
    setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
    toast.show(saved.has(slug) ? "Removed from wishlist." : "Saved to wishlist.");
  }

  return (
    <div className="public-shell">
      <PublicNav />

      <div className="mx-auto max-w-[1220px] px-5 py-12 md:px-10 md:py-16">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-extrabold tracking-tight text-white [font-family:var(--font-syne)] md:text-5xl">
            Discover stores
          </h1>
          <p className="mt-4 max-w-xl text-white/55">Browse Mysore&apos;s best independent fashion — filter by style, area, and live offers.</p>
        </motion.div>

        <div className="mt-10 flex flex-col gap-4 lg:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-white/40" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search stores, styles, areas…"
              className="h-12 border-white/10 bg-white/5 pl-11 text-white placeholder:text-white/35"
            />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="h-12 rounded-full border border-white/10 bg-white/5 px-5 text-sm font-semibold text-white outline-none"
          >
            <option value="featured">Featured</option>
            <option value="az">Name A–Z</option>
            <option value="za">Name Z–A</option>
            <option value="offers">Most offers</option>
          </select>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className="rounded-full px-4 py-2 text-sm font-semibold transition-all"
              style={{
                background: category === c ? "var(--brand-lime)" : "rgba(255,255,255,0.06)",
                color: category === c ? "#111" : "rgba(255,255,255,0.7)",
              }}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.03] p-4">
          <SlidersHorizontal className="size-4 text-white/40" />
          <select value={locality} onChange={(e) => setLocality(e.target.value)} className="rounded-lg border border-white/10 bg-transparent px-3 py-2 text-sm text-white">
            {LOCALITIES.map((l) => (
              <option key={l} value={l} className="bg-[#111]">{l}</option>
            ))}
          </select>
          <select value={priceBand} onChange={(e) => setPriceBand(e.target.value)} className="rounded-lg border border-white/10 bg-transparent px-3 py-2 text-sm text-white">
            <option value="any" className="bg-[#111]">Any price</option>
            <option value="offers" className="bg-[#111]">Has active offers</option>
          </select>
          <span className="ml-auto text-sm text-white/45">{filtered.length} stores</span>
        </div>
      </div>

      <section className="mx-auto max-w-[1220px] px-5 pb-16 md:px-10" id="offers">
        <h2 className="mb-8 text-xl font-bold text-white [font-family:var(--font-syne)]">Live offers</h2>
        <div className="flex gap-5 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {BANNERS.map((b) => (
            <Link
              key={b.id}
              href={`/stores/${b.store_slug}`}
              className={`min-w-[280px] shrink-0 rounded-2xl p-7 ${gradientClass(b.gradient)} shadow-[var(--shadow-lift)] transition hover:-translate-y-1`}
            >
              <p className="text-[0.66rem] font-semibold uppercase tracking-wider text-white/70">{b.store_name}</p>
              <p className="mt-2 text-xl font-extrabold text-white [font-family:var(--font-syne)]">{b.headline}</p>
              <p className="mt-1 text-sm text-white/65">{b.subline}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1220px] px-5 pb-24 md:px-10">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(268px,1fr))] gap-6 xl:gap-8">
          {filtered.map((s) => (
            <StoreCardGrid
              key={s.slug}
              store={s}
              saved={saved.has(s.slug)}
              onSave={() => toggleSave(s.slug)}
              onPreview={() => setPreviewSlug(s.slug)}
            />
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="py-20 text-center text-white/50">No stores match your filters.</p>
        )}
      </section>

      <PublicFooter />
      <StorePreviewDrawer slug={previewSlug} onClose={() => setPreviewSlug(null)} />
    </div>
  );
}
