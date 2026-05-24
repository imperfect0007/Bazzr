import type { SubscriptionTier } from "@/types/database";

export const TIER_LIMITS: Record<
  SubscriptionTier,
  { offers: number; catalog: number; drops: boolean; alerts: boolean }
> = {
  free: { offers: 3, catalog: 20, drops: false, alerts: false },
  spotlight: { offers: 10, catalog: 100, drops: true, alerts: false },
  amplify: { offers: 999999, catalog: 999999, drops: true, alerts: true },
};

export const TIER_PRICING_INR: Record<SubscriptionTier, number | null> = {
  free: 0,
  spotlight: 1499,
  amplify: 3999,
};

export function canAddOffer(tier: SubscriptionTier, currentCount: number) {
  return currentCount < TIER_LIMITS[tier].offers;
}

export function canAddCatalogItem(tier: SubscriptionTier, currentCount: number) {
  return currentCount < TIER_LIMITS[tier].catalog;
}
