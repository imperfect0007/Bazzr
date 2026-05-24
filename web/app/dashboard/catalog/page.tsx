"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Grid3X3, LayoutGrid, Search, Upload } from "lucide-react";
import { CATALOG } from "@/data/dashboard-mock";

export default function CatalogPage() {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [view, setView] = useState<"masonry" | "grid">("masonry");

  function toggle(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="mx-auto max-w-[1400px] space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold [font-family:var(--font-fraunces)]">Catalog</h1>
          <p className="mt-2 text-sm text-[var(--dash-mid)]">Product CMS — drag, tag, and publish your storefront gallery.</p>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => setView("masonry")} className={`rounded-lg p-2 ${view === "masonry" ? "bg-white/10" : ""}`}><LayoutGrid className="size-4" /></button>
          <button type="button" onClick={() => setView("grid")} className={`rounded-lg p-2 ${view === "grid" ? "bg-white/10" : ""}`}><Grid3X3 className="size-4" /></button>
        </div>
      </div>

      <div className="flex flex-wrap gap-4">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--dash-muted)]" />
          <input placeholder="Search catalog…" className="w-full rounded-xl border border-[var(--dash-border)] bg-[var(--dash-surface)] py-2.5 pl-10 pr-4 text-sm outline-none" />
        </div>
        <select className="rounded-xl border border-[var(--dash-border)] bg-[var(--dash-surface)] px-4 py-2.5 text-sm">
          <option>All folders</option>
          <option>Bridal</option>
          <option>Ethnic</option>
        </select>
      </div>

      <div className="rounded-2xl border-2 border-dashed border-[var(--dash-border)] bg-[var(--dash-surface-elevated)]/50 py-14 text-center transition-colors hover:border-[var(--dash-accent)]/40">
        <Upload className="mx-auto size-8 text-[var(--dash-accent)]" />
        <p className="mt-4 font-semibold">Drag & drop product images</p>
        <p className="mt-1 text-sm text-[var(--dash-mid)]">Bulk upload supported · PNG, JPG up to 10MB</p>
      </div>

      {selected.size > 0 && (
        <div className="sticky top-20 z-10 flex items-center gap-4 rounded-xl border border-[var(--dash-accent)]/30 bg-[var(--dash-surface)] px-4 py-3 shadow-lg">
          <span className="text-sm font-semibold">{selected.size} selected</span>
          <button type="button" className="text-xs font-bold text-[var(--dash-accent)]">Bulk edit</button>
          <button type="button" className="text-xs font-bold text-[var(--dash-danger)]">Delete</button>
        </div>
      )}

      <div className={view === "masonry" ? "columns-2 gap-4 md:columns-3 xl:columns-4" : "grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4"}>
        {CATALOG.map((item) => (
          <motion.div
            key={item.id}
            whileHover={{ y: -4 }}
            className={`dash-card group mb-4 break-inside-avoid overflow-hidden ${selected.has(item.id) ? "ring-2 ring-[var(--dash-accent)]" : ""}`}
          >
            <div className="relative aspect-[3/4] cursor-pointer" onClick={() => toggle(item.id)}>
              <Image src={item.image} alt="" fill className="object-cover transition group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
              <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 transition group-hover:opacity-100">
                <p className="text-sm font-semibold text-white">{item.title}</p>
                <p className="text-xs text-white/70">{item.priceRange}</p>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 text-xs text-[var(--dash-mid)]">
              <span>{item.views} views</span>
              <span>{item.saves} saves</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
