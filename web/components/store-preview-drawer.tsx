"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { X, MapPin, ArrowRight } from "lucide-react";
import { getStoreBySlug } from "@/data/mock";
import type { StoreDetail } from "@/lib/types";
import { springSnappy, useReducedMotionFlag } from "@/lib/motion-pref";

type Props = {
  slug: string | null;
  onClose: () => void;
};

export function StorePreviewDrawer({ slug, onClose }: Props) {
  const reduce = useReducedMotionFlag();
  const [store, setStore] = useState<StoreDetail | null>(null);

  useEffect(() => {
    if (!slug) {
      setStore(null);
      return;
    }
    setStore(getStoreBySlug(slug) ?? null);
  }, [slug]);

  return (
    <AnimatePresence>
      {slug && (
        <>
          <motion.button
            type="button"
            aria-label="Close preview"
            className="fixed inset-0 z-[140] bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            className="fixed bottom-0 right-0 top-0 z-[150] flex w-full max-w-[420px] flex-col border-l border-white/10 bg-[#111] shadow-[-24px_0_80px_-20px_rgba(0,0,0,0.5)] md:rounded-l-[24px]"
            initial={reduce ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={reduce ? undefined : { x: "100%" }}
            transition={reduce ? { duration: 0 } : springSnappy}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-white/40">Quick preview</p>
              <button type="button" onClick={onClose} className="flex size-10 items-center justify-center rounded-full text-white/60 hover:bg-white/10">
                <X className="size-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 pb-10 pt-2">
              {store ? (
                <div className="pb-6">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-neutral-900">
                    {store.cover_url && <Image src={store.cover_url} alt="" fill className="object-cover" />}
                  </div>
                  <h2 className="mt-6 text-2xl font-bold text-white [font-family:var(--font-syne)]">{store.name}</h2>
                  <p className="mt-2 flex items-center gap-1.5 text-sm text-white/50">
                    <MapPin className="size-3.5" /> {store.location} · {store.categories?.[0]}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-white/55">{store.bio}</p>
                  {store.offers?.[0] && (
                    <div className="mt-5 rounded-2xl border border-[var(--brand-coral)]/30 bg-[var(--brand-coral)]/10 px-4 py-3 text-sm font-medium text-[var(--brand-coral)]">
                      {store.offers[0].title}
                    </div>
                  )}
                  <Link
                    href={`/stores/${store.slug}`}
                    onClick={onClose}
                    className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--brand-lime)] py-3.5 text-sm font-semibold text-[#111]"
                  >
                    View full storefront <ArrowRight className="size-4" />
                  </Link>
                </div>
              ) : (
                <p className="pt-8 text-center text-white/50">Store not found.</p>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
