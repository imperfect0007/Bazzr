"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { X, MapPin, ArrowRight } from "lucide-react";
import { apiGet } from "@/lib/api";
import type { StoreDetail } from "@/lib/types";
import { springSnappy, useReducedMotionFlag } from "@/lib/motion-pref";
import { Skeleton } from "@/components/ui/skeleton";

type Props = {
  slug: string | null;
  onClose: () => void;
};

export function StorePreviewDrawer({ slug, onClose }: Props) {
  const reduce = useReducedMotionFlag();
  const [store, setStore] = useState<StoreDetail | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!slug) {
      setStore(null);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setStore(null);
    apiGet<{ store: StoreDetail }>(`/v1/stores/${slug}`)
      .then((r) => {
        if (!cancelled) setStore(r.store);
      })
      .catch(() => {
        if (!cancelled) setStore(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  return (
    <AnimatePresence>
      {slug && (
        <>
          <motion.button
            type="button"
            aria-label="Close preview"
            className="fixed inset-0 z-[140] bg-black/40 backdrop-blur-[2px] md:bg-black/25"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.22 }}
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            className="fixed bottom-0 right-0 top-0 z-[150] flex w-full max-w-[420px] flex-col border-l border-black/[0.06] bg-white shadow-[-24px_0_80px_-20px_rgba(0,0,0,0.18)] md:rounded-l-[24px]"
            initial={reduce ? false : { x: "100%", opacity: 0.98 }}
            animate={{ x: 0, opacity: 1 }}
            exit={reduce ? undefined : { x: "100%", opacity: 0.98 }}
            transition={reduce ? { duration: 0 } : springSnappy}
          >
            <div className="flex items-center justify-between border-b border-black/[0.06] px-6 py-5">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[var(--soft)]">
                Quick preview
              </p>
              <button
                type="button"
                onClick={onClose}
                className="flex size-10 items-center justify-center rounded-full text-[var(--muted)] transition-colors hover:bg-neutral-100 hover:text-[var(--ink)]"
              >
                <X className="size-5" strokeWidth={1.75} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 pb-10 pt-2">
              {loading && (
                <div className="space-y-4 pt-4">
                  <Skeleton className="aspect-[16/10] w-full rounded-2xl" />
                  <Skeleton className="h-6 w-2/3" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-4/5" />
                </div>
              )}
              {!loading && store && (
                <div className="pb-6">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-gradient-to-br from-neutral-900 to-neutral-800 shadow-inner">
                    {store.cover_url ? (
                      <Image src={store.cover_url} alt="" fill className="object-cover" />
                    ) : (
                      <div className="flex h-full items-center justify-center text-4xl text-white/30">
                        ✦
                      </div>
                    )}
                  </div>
                  <h2 className="mt-6 text-2xl font-bold tracking-tight text-[var(--ink)] [font-family:var(--font-syne)]">
                    {store.name}
                  </h2>
                  <p className="mt-2 flex items-center gap-1.5 text-[0.88rem] text-[var(--muted)]">
                    <MapPin className="size-3.5 shrink-0 opacity-70" />
                    {store.location}
                    <span className="mx-1 text-neutral-300">·</span>
                    <span className="font-medium text-[var(--ink)]">{store.categories?.[0]}</span>
                  </p>
                  <p className="mt-4 text-[0.9rem] leading-relaxed text-[var(--muted)]">{store.bio}</p>
                  {store.offers?.[0] && (
                    <div className="mt-5 rounded-2xl border border-[var(--hairline)] bg-neutral-50/80 px-4 py-3 text-[0.85rem] font-medium text-[var(--ink)]">
                      {store.offers[0].title}
                    </div>
                  )}
                  <Link
                    href={`/stores/${store.slug}`}
                    onClick={onClose}
                    className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--brand-lime)] py-3.5 text-[0.9rem] font-semibold text-[#141414] transition-transform hover:scale-[1.01] active:scale-[0.99]"
                  >
                    View full storefront
                    <ArrowRight className="size-4" strokeWidth={2} />
                  </Link>
                </div>
              )}
              {!loading && !store && (
                <p className="pt-8 text-center text-[0.9rem] text-[var(--muted)]">
                  Store could not be loaded.
                </p>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
