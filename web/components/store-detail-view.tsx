"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import {
  ArrowLeft,
  Bell,
  Heart,
  LayoutGrid,
  MessageCircle,
  Percent,
  Store,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { apiMutate } from "@/lib/api";
import type { CatalogItem, StoreDetail } from "@/lib/types";
import { PublicNav } from "@/components/public-nav";
import { useToast } from "@/components/toast-context";
import { springSnappy, useReducedMotionFlag } from "@/lib/motion-pref";

type Tab = "offers" | "catalog";

export function StoreDetailView({ store }: { store: StoreDetail }) {
  const toast = useToast();
  const reduce = useReducedMotionFlag();
  const [tab, setTab] = useState<Tab>("offers");
  const [quickSku, setQuickSku] = useState<CatalogItem | null>(null);
  const [mounted, setMounted] = useState(false);

  const wa = store.whatsapp_e164
    ? `https://wa.me/${store.whatsapp_e164.replace(/\D/g, "")}`
    : "#";

  useEffect(() => setMounted(true), []);

  async function visit() {
    try {
      await apiMutate(`/v1/stores/${store.slug}/intent/visit`, "POST");
      toast.show("We’ll ping the store — see you soon.");
    } catch {
      toast.show("Could not log intent.");
    }
  }

  async function wishlist() {
    try {
      await apiMutate(`/v1/stores/${store.slug}/wishlist`, "POST");
      toast.show("Saved to your demo wishlist.");
    } catch {
      toast.show("Could not save.");
    }
  }

  async function alerts() {
    try {
      await apiMutate(`/v1/stores/${store.slug}/alerts`, "POST");
      toast.show("Alerts on — you’ll hear about drops.");
    } catch {
      toast.show("Could not subscribe.");
    }
  }

  function dm() {
    if (wa === "#") {
      toast.show("WhatsApp number not set.");
      return;
    }
    window.open(wa, "_blank");
  }

  function trackOfferView(offerId: string | undefined) {
    void apiMutate(`/v1/stores/${store.slug}/events/offer-view`, "POST", { offerId });
  }

  function trackCatalogTap(catalogId: string | undefined) {
    void apiMutate(`/v1/stores/${store.slug}/events/catalog-tap`, "POST", {
      catalogId,
    });
  }

  const sortedOffers = [...(store.offers || [])].sort(
    (a, b) => +new Date(a.expires_at) - +new Date(b.expires_at)
  );

  const modal =
    mounted &&
    typeof document !== "undefined" &&
    createPortal(
      <AnimatePresence>
        {quickSku && (
          <motion.div
            role="dialog"
            aria-modal
            aria-labelledby="sku-title"
            className="fixed inset-0 z-[200]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.22 }}
          >
            <button
              type="button"
              aria-label="Close"
              className="absolute inset-0 bg-black/55 backdrop-blur-sm"
              onClick={() => setQuickSku(null)}
            />
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.96, y: 10 }}
              transition={reduce ? { duration: 0 } : springSnappy}
              className="absolute left-4 right-4 top-[10vh] z-[201] mx-auto max-h-[82vh] max-w-[420px] overflow-hidden rounded-[var(--radius-xl)] bg-white shadow-[var(--shadow-lift)] md:left-1/2 md:w-full md:-translate-x-1/2"
            >
              <div className="relative aspect-square bg-neutral-100">
                <Image
                  src={quickSku.image_url}
                  alt={quickSku.product_type || "Piece"}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 420px"
                />
                <button
                  type="button"
                  className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-md transition-colors hover:bg-black/55"
                  onClick={() => setQuickSku(null)}
                >
                  <X className="size-5" strokeWidth={2} />
                </button>
              </div>
              <div className="space-y-2 border-t border-[var(--hairline)] px-7 py-6">
                <h3 id="sku-title" className="text-lg font-semibold text-[var(--ink)]">
                  {quickSku.product_type || "Look"}
                </h3>
                {quickSku.price_range && (
                  <p className="text-[0.95rem] font-medium text-[var(--muted)]">{quickSku.price_range}</p>
                )}
                <button
                  type="button"
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--brand-lime)] py-3.5 text-[0.9rem] font-semibold text-[#111]"
                  onClick={() => {
                    trackCatalogTap(quickSku.id);
                    dm();
                  }}
                >
                  <MessageCircle className="size-4" />
                  DM about this piece
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body
    );

  return (
    <>
      {modal}
      <div className="public-shell pb-36 md:pb-28">
        <PublicNav />

        <section className="relative mx-auto max-w-[1220px] px-5 pt-8 md:px-10 md:pt-11">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[0.85rem] font-medium text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
          >
            <ArrowLeft className="size-4" strokeWidth={2} />
            Discovery
          </Link>

          <div className="relative mt-8 overflow-hidden rounded-[var(--radius-xl)] border border-[var(--hairline)] bg-neutral-950 shadow-[var(--shadow-lift)] md:mt-10">
            <div className="relative aspect-[21/9] min-h-[200px] w-full md:aspect-[21/8] md:min-h-[240px]">
              {store.cover_url ? (
                <Image src={store.cover_url} alt="" priority fill className="object-cover" />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-800 to-black" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
              <div className="absolute bottom-0 left-0 flex max-w-xl flex-col gap-4 p-7 md:p-10">
                <span className="inline-flex w-fit items-center gap-2 rounded-[var(--radius-pill)] border border-white/15 bg-black/35 px-3 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-white/85 backdrop-blur-md">
                  <Store className="size-3.5" />
                  Boutique on BAZZR
                </span>
                <h1 className="text-[clamp(1.85rem,4vw,2.75rem)] font-extrabold leading-[1.05] tracking-tight text-white [font-family:var(--font-syne)]">
                  {store.name}
                </h1>
                <p className="text-[0.92rem] text-white/82">
                  {store.location}
                  {" · "}
                  <span className="font-semibold text-[var(--brand-lime)]">{store.categories?.[0]}</span>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-14">
            <div>
              <p className="max-w-[38rem] text-[1.02rem] leading-relaxed text-[var(--muted)]">{store.bio}</p>
              {store.open_hours && (
                <p className="mt-6 inline-flex rounded-[var(--radius-md)] border border-[var(--hairline)] bg-white/80 px-4 py-2.5 text-[0.82rem] font-medium text-[var(--ink)] backdrop-blur-sm">
                  Hours · {store.open_hours}
                </p>
              )}

              <LayoutGroup id="store-tabs">
                <div className="mt-12 flex gap-10 border-b border-[var(--hairline)]">
                  <button
                    type="button"
                    onClick={() => setTab("offers")}
                    className="relative flex items-center gap-2 pb-4 text-[0.92rem] font-semibold"
                    style={{
                      color: tab === "offers" ? "var(--ink)" : "var(--soft)",
                    }}
                  >
                    <Percent className="size-4 opacity-70" strokeWidth={2} />
                    Offers
                    {tab === "offers" && (
                      <motion.span
                        layoutId="store-tab-indicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[var(--brand-lime)]"
                        transition={springSnappy}
                      />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab("catalog")}
                    className="relative flex items-center gap-2 pb-4 text-[0.92rem] font-semibold"
                    style={{
                      color: tab === "catalog" ? "var(--ink)" : "var(--soft)",
                    }}
                  >
                    <LayoutGrid className="size-4 opacity-70" strokeWidth={2} />
                    Catalog
                    {tab === "catalog" && (
                      <motion.span
                        layoutId="store-tab-indicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[var(--brand-lime)]"
                        transition={springSnappy}
                      />
                    )}
                  </button>
                </div>
              </LayoutGroup>

              {tab === "offers" && (
                <div className="mt-10 flex flex-col gap-4">
                  {sortedOffers.length === 0 && (
                    <p className="rounded-[var(--radius-lg)] border border-dashed border-[var(--hairline)] bg-neutral-50/80 px-6 py-14 text-center text-[0.9rem] text-[var(--muted)]">
                      Offers will appear once the store publishes them.
                    </p>
                  )}
                  {sortedOffers.map((o) => (
                    <motion.div
                      key={o.id}
                      layout
                      whileHover={reduce ? undefined : { y: -2 }}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius-lg)] border border-[var(--hairline)] bg-white px-7 py-6 shadow-[var(--shadow-soft)]"
                      onMouseEnter={() => trackOfferView(o.id)}
                    >
                      <div>
                        <div className="text-[1rem] font-semibold text-[var(--ink)]">{o.title}</div>
                        <div className="mt-2 text-[0.8rem] font-medium uppercase tracking-[0.1em] text-[var(--soft)]">
                          Expires · {new Date(o.expires_at).toLocaleDateString()}
                        </div>
                      </div>
                      <span className="rounded-[var(--radius-pill)] bg-[var(--brand-coral)]/10 px-4 py-1.5 text-[0.76rem] font-bold text-[var(--brand-coral)]">
                        Seasonal edit
                      </span>
                    </motion.div>
                  ))}
                </div>
              )}

              {tab === "catalog" && (
                <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
                  {(store.catalog || []).map((c) => (
                    <motion.button
                      key={c.id}
                      type="button"
                      layout
                      whileHover={reduce ? undefined : { y: -3 }}
                      className="group relative aspect-square overflow-hidden rounded-[var(--radius-lg)] border border-[var(--hairline)] bg-neutral-50 shadow-[var(--shadow-soft)]"
                      onClick={() => {
                        trackCatalogTap(c.id);
                        setQuickSku(c);
                      }}
                    >
                      <Image
                        src={c.image_url}
                        alt={c.product_type || "Catalog"}
                        fill
                        sizes="(max-width: 640px) 50vw, 200px"
                        className="object-cover transition duration-700 ease-out group-hover:scale-[1.08]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                      <div className="absolute inset-x-0 bottom-0 translate-y-2 px-4 pb-4 opacity-0 transition-[opacity,transform] group-hover:translate-y-0 group-hover:opacity-100">
                        <p className="text-[0.76rem] font-semibold text-white drop-shadow">{c.product_type}</p>
                        {c.price_range && (
                          <p className="text-[0.7rem] text-white/85">{c.price_range}</p>
                        )}
                      </div>
                    </motion.button>
                  ))}
                </div>
              )}
            </div>

            {/* Desktop sticky rail */}
            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-3 rounded-[var(--radius-xl)] border border-[var(--hairline)] bg-white/92 p-5 shadow-[var(--shadow-lift)] backdrop-blur-xl">
                <motion.button
                  type="button"
                  whileTap={reduce ? undefined : { scale: 0.97 }}
                  onClick={() => void visit()}
                  className="flex w-full items-center justify-center gap-2 rounded-[var(--radius-pill)] bg-[var(--brand-lime)] py-3.5 text-[0.9rem] font-semibold text-[#111] shadow-[0_12px_36px_-12px_rgba(198,255,0,0.55)]"
                >
                  Planning to visit
                </motion.button>
                <button
                  type="button"
                  onClick={() => void wishlist()}
                  className="flex w-full items-center justify-center gap-2 rounded-[var(--radius-pill)] border border-[var(--hairline)] bg-[var(--charcoal)] py-3.5 text-[0.88rem] font-semibold text-white transition-colors hover:bg-neutral-800"
                >
                  <Heart className="size-4" strokeWidth={2} />
                  Save store
                </button>
                <button
                  type="button"
                  onClick={() => void alerts()}
                  className="flex w-full items-center justify-center gap-2 rounded-[var(--radius-pill)] border border-[var(--hairline)] bg-white py-3.5 text-[0.88rem] font-semibold text-[var(--ink)] transition-colors hover:bg-neutral-50"
                >
                  <Bell className="size-4" strokeWidth={2} />
                  Offer alerts
                </button>
                <button
                  type="button"
                  onClick={dm}
                  className="flex w-full items-center justify-center gap-2 rounded-[var(--radius-pill)] border border-[var(--brand-coral)]/35 bg-[var(--brand-coral)]/8 py-3.5 text-[0.88rem] font-semibold text-[var(--brand-coral)]"
                >
                  <MessageCircle className="size-4" strokeWidth={2} />
                  DM to order
                </button>
              </div>
            </aside>
          </div>
        </section>

        {/* Mobile sticky CTA */}
        <div className="fixed bottom-0 left-0 right-0 z-[90] border-t border-[var(--hairline)] bg-white/92 p-4 shadow-[0_-12px_40px_-12px_rgba(0,0,0,0.12)] backdrop-blur-xl md:hidden">
          <div className="mx-auto flex max-w-lg gap-2">
            <motion.button
              type="button"
              whileTap={reduce ? undefined : { scale: 0.98 }}
              className="flex-1 rounded-[var(--radius-pill)] bg-[var(--brand-lime)] py-3.5 text-[0.88rem] font-semibold text-[#111]"
              onClick={() => void visit()}
            >
              Visit
            </motion.button>
            <button
              type="button"
              className="flex size-12 items-center justify-center rounded-full border border-[var(--hairline)] bg-[var(--charcoal)] text-white"
              onClick={() => void wishlist()}
            >
              <Heart className="size-[18px]" strokeWidth={2} />
            </button>
            <button
              type="button"
              className="flex size-12 items-center justify-center rounded-full border border-[var(--hairline)] bg-white text-[var(--ink)]"
              onClick={() => void alerts()}
            >
              <Bell className="size-[18px]" strokeWidth={2} />
            </button>
            <button
              type="button"
              className="flex size-12 items-center justify-center rounded-full border border-[var(--brand-coral)]/40 bg-[var(--brand-coral)]/10 text-[var(--brand-coral)]"
              onClick={dm}
            >
              <MessageCircle className="size-[18px]" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
