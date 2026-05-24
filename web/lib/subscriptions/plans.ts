import type { SubscriptionTier } from "@/types/database";

export const PLAN_LIMITS: Record<
  SubscriptionTier,
  { offers: number; catalog: number; campaigns: boolean; dropCalendar: boolean }
> = {
  free: { offers: 3, catalog: 20, campaigns: false, dropCalendar: false },
  spotlight: { offers: 10, catalog: 100, campaigns: false, dropCalendar: true },
  amplify: { offers: 999999, catalog: 999999, campaigns: true, dropCalendar: true },
};

export const STRIPE_PRICE_IDS: Record<Exclude<SubscriptionTier, "free">, string | undefined> = {
  spotlight: process.env.STRIPE_PRICE_SPOTLIGHT,
  amplify: process.env.STRIPE_PRICE_AMPLIFY,
};

export function getPlanLimits(tier: SubscriptionTier) {
  return PLAN_LIMITS[tier] ?? PLAN_LIMITS.free;
}

export function canUseFeature(
  tier: SubscriptionTier,
  feature: "campaigns" | "dropCalendar" | "notifications"
) {
  const limits = getPlanLimits(tier);
  if (feature === "campaigns") return limits.campaigns;
  if (feature === "dropCalendar") return limits.dropCalendar;
  if (feature === "notifications") return tier === "amplify";
  return false;
}
