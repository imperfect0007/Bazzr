import { createClient } from "@/lib/supabase/server";
import type { Drop, Offer, Store } from "@/types/database";

export async function getStoreDashboardSummary(ownerId: string) {
  const supabase = await createClient();

  const { data: store, error: storeErr } = await supabase
    .from("stores")
    .select("*")
    .eq("owner_id", ownerId)
    .maybeSingle();

  if (storeErr) throw storeErr;
  if (!store) return null;

  const storeRow = store as Store;
  const since = new Date(Date.now() - 7 * 864e5).toISOString();

  const [events, offers, catalog, drops, alerts] = await Promise.all([
    supabase
      .from("shopper_events")
      .select("*")
      .eq("store_id", storeRow.id)
      .gte("created_at", since)
      .order("created_at", { ascending: false })
      .limit(30),
    supabase.from("offers").select("*").eq("store_id", storeRow.id).order("expires_at"),
    supabase.from("catalog_items").select("id").eq("store_id", storeRow.id),
    supabase.from("drops").select("*").eq("store_id", storeRow.id).order("starts_at"),
    supabase
      .from("alert_subscriptions")
      .select("id")
      .eq("store_id", storeRow.id)
      .gte("created_at", since),
  ]);

  const ev = events.data ?? [];
  const stats = {
    visit_intents_7d: ev.filter((e) => e.event_type === "planning_to_visit").length,
    wishlist_7d: ev.filter((e) => e.event_type === "wishlist_save").length,
    alert_subscribers_7d: alerts.data?.length ?? 0,
    offer_views_7d: ev.filter((e) => e.event_type === "offer_view").length,
    catalog_taps_7d: ev.filter((e) => e.event_type === "catalog_click").length,
  };

  return {
    store: storeRow,
    stats,
    recent_intents: ev.map((e) => ({
      id: e.id,
      type: e.event_type
        .replace("planning_to_visit", "visit")
        .replace("wishlist_save", "wishlist")
        .replace("alert_subscribe", "alert"),
      created_at: e.created_at,
    })),
    offers: (offers.data ?? []) as Offer[],
    catalog_count: catalog.data?.length ?? 0,
    drops: (drops.data ?? []) as Drop[],
  };
}

export async function createOffer(
  storeId: string,
  payload: { title: string; discount_type: string; min_spend?: number; expires_at: string }
) {
  const supabase = await createClient();
  return supabase.from("offers").insert({ ...payload, store_id: storeId, active: true });
}

export async function deleteOffer(offerId: string) {
  const supabase = await createClient();
  return supabase.from("offers").delete().eq("id", offerId);
}
