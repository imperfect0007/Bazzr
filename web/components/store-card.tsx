"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, Heart, MapPin } from "lucide-react";
import type { StoreCard as StoreCardType } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Props = {
  store: StoreCardType;
  saved?: boolean;
  onPreview?: () => void;
  onSave?: () => void;
  className?: string;
};

export function StoreCardGrid({ store, saved, onPreview, onSave, className }: Props) {
  const topOffer = store.offers?.[0];

  return (
    <motion.article
      layout
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      className={cn("group relative", className)}
    >
      <Link
        href={`/stores/${store.slug}`}
        className="relative block overflow-hidden rounded-[var(--radius-lg)] border border-white/[0.08] bg-[#141414] shadow-[var(--shadow-soft)] transition-shadow hover:shadow-[var(--shadow-lift)]"
      >
        <div className="relative aspect-[16/10.5] overflow-hidden bg-neutral-900">
          {store.cover_url ? (
            <Image src={store.cover_url} alt="" fill className="object-cover transition duration-700 group-hover:scale-[1.06]" />
          ) : (
            <div className="flex h-full items-center justify-center text-5xl text-white/20">✦</div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          {topOffer && (
            <Badge className="absolute left-4 top-4 border-0 bg-[var(--brand-coral)]/90 text-white">
              {topOffer.title}
            </Badge>
          )}
        </div>
        <div className="space-y-3 px-6 pb-6 pt-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-[1.05rem] font-bold leading-tight text-white [font-family:var(--font-syne)]">{store.name}</h3>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[0.78rem] text-white/50">
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3.5" strokeWidth={2} />
              {store.location}
            </span>
            <span className="rounded-full bg-[var(--brand-lime)]/20 px-2.5 py-0.5 text-[0.66rem] font-bold uppercase tracking-wide text-[var(--brand-lime)]">
              {store.categories?.[0]}
            </span>
          </div>
          {store.bio && <p className="line-clamp-2 text-[0.82rem] leading-relaxed text-white/55">{store.bio}</p>}
        </div>
      </Link>
      <div className="absolute right-4 top-4 z-20 flex gap-2">
        {onSave && (
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            aria-label="Save store"
            onClick={(e) => {
              e.preventDefault();
              onSave();
            }}
            className={cn(
              "flex size-10 items-center justify-center rounded-full border backdrop-blur-md transition-colors",
              saved ? "border-[var(--brand-lime)]/50 bg-[var(--brand-lime)]/20 text-[var(--brand-lime)]" : "border-white/20 bg-black/40 text-white hover:bg-black/60"
            )}
          >
            <Heart className={cn("size-[18px]", saved && "fill-current")} strokeWidth={2} />
          </motion.button>
        )}
        {onPreview && (
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            aria-label="Quick preview"
            onClick={(e) => {
              e.preventDefault();
              onPreview();
            }}
            className="flex size-10 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md hover:bg-black/60"
          >
            <Eye className="size-[18px]" strokeWidth={2} />
          </motion.button>
        )}
      </div>
    </motion.article>
  );
}
