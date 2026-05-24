import { createClient } from "@/lib/supabase/server";
import { ApiError } from "@/lib/rbac/guards";
import { getPlanLimits } from "@/lib/subscriptions/plans";
import type { Store, SubscriptionTier } from "@/types/database";

export async function getStoreTier(store: Store): Promise<SubscriptionTier> {
  const tier = store.subscription_tier ?? "free";
  if (store.trial_ends_at && new Date(store.trial_ends_at) > new Date()) {
    return tier === "free" ? "spotlight" : tier;
  }
  return tier;
}

export async function enforceOfferLimit(storeId: string, tier: SubscriptionTier) {
  const supabase = await createClient();
  const limit = getPlanLimits(tier).offers;
  const { count } = await supabase
    .from("offers")
    .select("*", { count: "exact", head: true })
    .eq("store_id", storeId)
    .not("status", "eq", "archived");

  if ((count ?? 0) >= limit) {
    throw new ApiError(`Offer limit reached for ${tier} plan (${limit})`, 403, "LIMIT_OFFERS");
  }
}

export async function enforceCatalogLimit(storeId: string, tier: SubscriptionTier, adding = 1) {
  const supabase = await createClient();
  const limit = getPlanLimits(tier).catalog;
  const { count } = await supabase
    .from("catalog_items")
    .select("*", { count: "exact", head: true })
    .eq("store_id", storeId);

  if ((count ?? 0) + adding > limit) {
    throw new ApiError(`Catalog limit reached for ${tier} plan (${limit})`, 403, "LIMIT_CATALOG");
  }
}

export async function enforceFeature(
  tier: SubscriptionTier,
  feature: "campaigns" | "dropCalendar" | "notifications"
) {
  const { canUseFeature } = await import("@/lib/subscriptions/plans");
  if (!canUseFeature(tier, feature)) {
    throw new ApiError(`${feature} requires a higher subscription plan`, 403, "FEATURE_GATED");
  }
}
