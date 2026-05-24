"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Copy, MoreHorizontal, Pause, Trash2 } from "lucide-react";
import type { DashboardOffer } from "@/data/dashboard-mock";

type Props = {
  offer: DashboardOffer;
  onEdit?: () => void;
  view?: "grid" | "list";
};

export function OfferCard({ offer, onEdit, view = "grid" }: Props) {
  const ctr = offer.views > 0 ? ((offer.clicks / offer.views) * 100).toFixed(1) : "0";
  const urgent = new Date(offer.expiresAt).getTime() - Date.now() < 3 * 864e5;

  if (view === "list") {
    return (
      <motion.div whileHover={{ x: 2 }} className="dash-card flex flex-wrap items-center gap-4 p-5">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="font-semibold">{offer.title}</p>
            {!offer.active && <span className="rounded-full bg-white/10 px-2 py-0.5 text-[0.65rem] font-bold uppercase">Paused</span>}
            {urgent && offer.active && <span className="rounded-full bg-[var(--dash-danger)]/15 px-2 py-0.5 text-[0.65rem] font-bold text-[var(--dash-danger)]">Ending soon</span>}
          </div>
          <p className="mt-1 text-xs text-[var(--dash-mid)]">{offer.views} views · {offer.clicks} clicks · {ctr}% CTR</p>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={onEdit} className="rounded-lg border border-[var(--dash-border)] px-3 py-1.5 text-xs font-semibold hover:bg-white/5">Edit</button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div whileHover={{ y: -4 }} className="dash-card group overflow-hidden">
      {offer.image && (
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image src={offer.image} alt="" fill className="object-cover transition duration-500 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          {urgent && offer.active && (
            <span className="absolute left-3 top-3 rounded-full bg-[var(--dash-danger)] px-2.5 py-1 text-[0.65rem] font-bold text-white">Urgent</span>
          )}
        </div>
      )}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <p className="font-semibold leading-snug">{offer.title}</p>
          <button type="button" className="rounded-lg p-1 text-[var(--dash-mid)] opacity-0 transition group-hover:opacity-100 hover:bg-white/5" aria-label="More">
            <MoreHorizontal className="size-4" />
          </button>
        </div>
        <p className="mt-2 text-xs text-[var(--dash-mid)]">{offer.discountValue} · Ends {new Date(offer.expiresAt).toLocaleDateString()}</p>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          <div><p className="text-lg font-bold [font-family:var(--font-fraunces)]">{offer.views}</p><p className="text-[0.6rem] uppercase text-[var(--dash-muted)]">Views</p></div>
          <div><p className="text-lg font-bold [font-family:var(--font-fraunces)]">{offer.clicks}</p><p className="text-[0.6rem] uppercase text-[var(--dash-muted)]">Clicks</p></div>
          <div><p className="text-lg font-bold text-[var(--dash-accent)] [font-family:var(--font-fraunces)]">{ctr}%</p><p className="text-[0.6rem] uppercase text-[var(--dash-muted)]">CTR</p></div>
        </div>
        <div className="mt-4 flex gap-2 opacity-0 transition group-hover:opacity-100">
          <button type="button" onClick={onEdit} className="flex-1 rounded-lg bg-[var(--dash-accent)] py-2 text-xs font-bold text-[#111]">Edit</button>
          <button type="button" className="rounded-lg border border-[var(--dash-border)] p-2 hover:bg-white/5"><Pause className="size-3.5" /></button>
          <button type="button" className="rounded-lg border border-[var(--dash-border)] p-2 hover:bg-white/5"><Copy className="size-3.5" /></button>
          <button type="button" className="rounded-lg border border-[var(--dash-border)] p-2 text-[var(--dash-danger)] hover:bg-[var(--dash-danger)]/10"><Trash2 className="size-3.5" /></button>
        </div>
      </div>
    </motion.div>
  );
}
