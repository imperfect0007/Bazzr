"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { OfferCard } from "@/components/dashboard/offers/offer-card";
import type { DashboardOffer } from "@/data/dashboard-mock";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function CreateOfferModal({ open, onOpenChange }: Props) {
  const preview: DashboardOffer = {
    id: "preview",
    title: "30% off above ₹30,000",
    description: "Eid collection preview",
    discountType: "percent",
    discountValue: "30%",
    minSpend: 30000,
    expiresAt: new Date(Date.now() + 7 * 864e5).toISOString(),
    active: true,
    views: 0,
    clicks: 0,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&h=400&fit=crop",
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto border-[var(--dash-border)] bg-[var(--dash-surface)] text-[var(--dash-ink)]">
        <DialogHeader>
          <DialogTitle className="[font-family:var(--font-fraunces)]">Create offer</DialogTitle>
        </DialogHeader>
        <div className="grid gap-8 lg:grid-cols-2">
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onOpenChange(false); }}>
            <div><Label>Title</Label><Input defaultValue={preview.title} className="mt-2 border-[var(--dash-border)] bg-[var(--dash-surface-elevated)]" /></div>
            <div><Label>Description</Label><Input defaultValue={preview.description} className="mt-2 border-[var(--dash-border)] bg-[var(--dash-surface-elevated)]" /></div>
            <div className="grid grid-cols-2 gap-4">
              <div><Label>Discount type</Label><Input defaultValue="Percent" className="mt-2 border-[var(--dash-border)] bg-[var(--dash-surface-elevated)]" /></div>
              <div><Label>Value</Label><Input defaultValue="30%" className="mt-2 border-[var(--dash-border)] bg-[var(--dash-surface-elevated)]" /></div>
            </div>
            <div><Label>Minimum spend (₹)</Label><Input defaultValue="30000" className="mt-2 border-[var(--dash-border)] bg-[var(--dash-surface-elevated)]" /></div>
            <div><Label>Expiry date</Label><Input type="date" className="mt-2 border-[var(--dash-border)] bg-[var(--dash-surface-elevated)]" /></div>
            <label className="flex items-center gap-3 text-sm"><input type="checkbox" defaultChecked className="accent-[var(--dash-accent)]" /> Active immediately</label>
            <div className="rounded-xl border border-dashed border-[var(--dash-border)] py-8 text-center text-sm text-[var(--dash-mid)]">Drop banner image here</div>
            <Button type="submit" className="w-full">Publish offer</Button>
          </form>
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[var(--dash-mid)]">Live preview</p>
            <OfferCard offer={preview} />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
