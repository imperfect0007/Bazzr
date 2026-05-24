"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { TIER_PRICING_INR } from "@/lib/subscription";
import type { SubscriptionTier } from "@/types/database";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentTier: SubscriptionTier;
  feature: string;
};

const UPGRADE_ORDER: SubscriptionTier[] = ["free", "spotlight", "amplify"];

export function UpgradeModal({ open, onOpenChange, currentTier, feature }: Props) {
  const nextTier = UPGRADE_ORDER[UPGRADE_ORDER.indexOf(currentTier) + 1] ?? "amplify";
  const price = TIER_PRICING_INR[nextTier];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Upgrade to unlock {feature}</DialogTitle>
          <DialogDescription>
            Your {currentTier} plan has reached its limit. Upgrade to {nextTier} for more capacity
            {price ? ` — ₹${price.toLocaleString("en-IN")}/mo` : ""}.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-3 pt-4">
          <Button disabled>Billing checkout (Stripe placeholder)</Button>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Maybe later
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
