import { createClient } from "@/lib/supabase/server";
import { getAdminClient } from "@/lib/db/admin";

export type AnalyticsRange = "7d" | "30d" | "90d";

function rangeToDays(range: AnalyticsRange) {
  return range === "7d" ? 7 : range === "30d" ? 30 : 90;
}

export async function getAnalyticsOverview(storeId: string, range: AnalyticsRange = "30d") {
  const supabase = await createClient();
  const days = rangeToDays(range);
  const since = new Date();
  since.setDate(since.getDate() - days);

  const { data: events } = await supabase
    .from("shopper_events")
    .select("event_type, created_at")
    .eq("store_id", storeId)
    .gte("created_at", since.toISOString());

  const counts: Record<string, number> = {};
  for (const e of events ?? []) {
    counts[e.event_type] = (counts[e.event_type] ?? 0) + 1;
  }

  const visitIntents = (counts.visit_intent ?? 0) + (counts.planning_to_visit ?? 0);
  const offerViews = counts.offer_view ?? 0;
  const offerClicks = counts.offer_click ?? 0;
  const wishlistSaves = counts.wishlist_save ?? 0;
  const alertSubscribes = counts.alert_subscribe ?? 0;

  const { data: offers } = await supabase
    .from("offers")
    .select("id, title, view_count, click_count")
    .eq("store_id", storeId)
    .order("click_count", { ascending: false })
    .limit(5);

  const { count: subscriberCount } = await supabase
    .from("alert_subscriptions")
    .select("*", { count: "exact", head: true })
    .eq("store_id", storeId)
    .eq("is_active", true);

  return {
    range,
    funnel: {
      storefront_views: counts.storefront_view ?? 0,
      visit_intents: visitIntents,
      wishlist_saves: wishlistSaves,
      alert_subscribes: alertSubscribes,
    },
    offers: {
      views: offerViews,
      clicks: offerClicks,
      ctr: offerViews > 0 ? Number(((offerClicks / offerViews) * 100).toFixed(2)) : 0,
      top_offers: offers ?? [],
    },
    subscribers: subscriberCount ?? 0,
    engagement_rate:
      visitIntents > 0
        ? Number((((wishlistSaves + offerClicks) / visitIntents) * 100).toFixed(2))
        : 0,
  };
}

export async function getDailySeries(storeId: string, days = 30) {
  const admin = getAdminClient();
  const since = new Date();
  since.setDate(since.getDate() - days);

  const { data: events } = await admin
    .from("shopper_events")
    .select("event_type, created_at")
    .eq("store_id", storeId)
    .gte("created_at", since.toISOString());

  const buckets = new Map<string, Record<string, number>>();

  for (const e of events ?? []) {
    const day = e.created_at.slice(0, 10);
    if (!buckets.has(day)) buckets.set(day, {});
    const b = buckets.get(day)!;
    b[e.event_type] = (b[e.event_type] ?? 0) + 1;
  }

  return Array.from(buckets.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([day, counts]) => ({
      day,
      visit_intents: (counts.visit_intent ?? 0) + (counts.planning_to_visit ?? 0),
      wishlist_saves: counts.wishlist_save ?? 0,
      offer_clicks: counts.offer_click ?? 0,
    }));
}

export async function getTopCatalogItems(storeId: string, limit = 10) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("catalog_items")
    .select("id, title, name, view_count, price, is_featured")
    .eq("store_id", storeId)
    .order("view_count", { ascending: false })
    .limit(limit);
  return data ?? [];
}
