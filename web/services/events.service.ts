import { createClient } from "@/lib/supabase/client";
import type { ShopperEventType } from "@/types/database";

export async function trackShopperEvent(
  storeId: string,
  eventType: ShopperEventType,
  opts?: { offerId?: string; catalogId?: string }
) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const row = {
    store_id: storeId,
    shopper_id: user?.id ?? null,
    event_type: eventType,
    offer_id: opts?.offerId ?? null,
    catalog_id: opts?.catalogId ?? null,
  };

  const { error } = await supabase.from("shopper_events").insert(row);
  if (error) throw error;

  if (!user) return;

  if (eventType === "planning_to_visit") {
    await supabase.from("visit_intents").insert({ store_id: storeId, shopper_id: user.id });
  }
  if (eventType === "wishlist_save") {
    await supabase.from("wishlist_stores").upsert(
      { store_id: storeId, shopper_id: user.id },
      { onConflict: "store_id,shopper_id" }
    );
  }
  if (eventType === "alert_subscribe") {
    await supabase.from("alert_subscriptions").upsert(
      { store_id: storeId, shopper_id: user.id },
      { onConflict: "store_id,shopper_id" }
    );
  }
}

export type WishlistRow = {
  id: string;
  store_id: string;
  shopper_id: string;
  created_at: string;
  stores: {
    slug: string;
    name: string;
    location: string;
    cover_url: string | null;
  } | null;
};

export async function getWishlistForUser(userId: string): Promise<WishlistRow[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("wishlist_stores")
    .select("id, store_id, shopper_id, created_at, stores(slug, name, location, cover_url)")
    .eq("shopper_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []) as WishlistRow[];
}
