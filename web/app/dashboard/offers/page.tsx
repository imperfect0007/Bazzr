"use client";

import { useState } from "react";
import { Grid3X3, List, Plus } from "lucide-react";
import { OFFERS } from "@/data/dashboard-mock";
import { OfferCard } from "@/components/dashboard/offers/offer-card";
import { CreateOfferModal } from "@/components/dashboard/modals/create-offer-modal";

export default function OffersPage() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="mx-auto max-w-[1400px] space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold [font-family:var(--font-fraunces)]">Offers</h1>
          <p className="mt-2 text-sm text-[var(--dash-mid)]">Campaign management — create, pause, and track performance.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-xl border border-[var(--dash-border)] p-1">
            <button type="button" onClick={() => setView("grid")} className={`rounded-lg p-2 ${view === "grid" ? "bg-white/10" : ""}`} aria-label="Grid"><Grid3X3 className="size-4" /></button>
            <button type="button" onClick={() => setView("list")} className={`rounded-lg p-2 ${view === "list" ? "bg-white/10" : ""}`} aria-label="List"><List className="size-4" /></button>
          </div>
          <button type="button" onClick={() => setModalOpen(true)} className="inline-flex items-center gap-2 rounded-xl bg-[var(--dash-accent)] px-5 py-2.5 text-sm font-bold text-[#111]">
            <Plus className="size-4" /> New offer
          </button>
        </div>
      </div>

      {OFFERS.length === 0 ? (
        <div className="dash-card flex flex-col items-center py-20 text-center">
          <p className="text-lg font-semibold">No offers yet</p>
          <p className="mt-2 text-sm text-[var(--dash-mid)]">Create your first campaign to attract walk-in shoppers.</p>
          <button type="button" onClick={() => setModalOpen(true)} className="mt-6 rounded-xl bg-[var(--dash-accent)] px-6 py-2.5 text-sm font-bold text-[#111]">Create offer</button>
        </div>
      ) : view === "grid" ? (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {OFFERS.map((o) => <OfferCard key={o.id} offer={o} onEdit={() => setModalOpen(true)} />)}
        </div>
      ) : (
        <div className="space-y-3">
          {OFFERS.map((o) => <OfferCard key={o.id} offer={o} view="list" onEdit={() => setModalOpen(true)} />)}
        </div>
      )}

      <CreateOfferModal open={modalOpen} onOpenChange={setModalOpen} />
    </div>
  );
}
