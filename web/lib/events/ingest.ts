import { createClient } from "@/lib/supabase/server";
import { getAdminClient } from "@/lib/db/admin";
import type { ingestEventSchema } from "@/lib/validators/events";
import type { ShopperEventType, Json } from "@/types/database";
import type { z } from "zod";

type IngestInput = z.infer<typeof ingestEventSchema> & { shopper_id?: string | null };

const EVENT_MAP: Record<string, ShopperEventType> = {
  visit_intent: "planning_to_visit",
  planning_to_visit: "planning_to_visit",
  wishlist_save: "wishlist_save",
  offer_view: "offer_view",
  offer_click: "offer_click",
  catalog_view: "catalog_view",
  catalog_click: "catalog_click",
  alert_subscribe: "alert_subscribe",
  alert_open: "alert_open",
  storefront_view: "storefront_view",
};

const DEDUP_TTL_MS = 60_000;

export async function ingestEvent(input: IngestInput) {
  const supabase = await createClient();
  const admin = getAdminClient();

  if (input.dedup_key) {
    const cutoff = new Date(Date.now() - DEDUP_TTL_MS).toISOString();
    await admin.from("event_dedup").delete().lt("created_at", cutoff);

    const { error: dedupErr } = await admin.from("event_dedup").insert({
      dedup_key: `${input.store_id}:${input.event_type}:${input.dedup_key}`,
      store_id: input.store_id,
    });

    if (dedupErr?.code === "23505") {
      return { skipped: true, reason: "deduplicated" };
    }
  }

  const dbEventType = EVENT_MAP[input.event_type] ?? (input.event_type as ShopperEventType);
  const meta = input.metadata ?? {};

  const { data, error } = await supabase.from("shopper_events").insert({
    store_id: input.store_id,
    shopper_id: input.shopper_id ?? null,
    event_type: dbEventType,
    offer_id: typeof meta.offer_id === "string" ? meta.offer_id : null,
    catalog_id: typeof meta.catalog_item_id === "string" ? meta.catalog_item_id : null,
    metadata: meta as Json,
  }).select().single();

  if (error) throw error;

  await enrichSideEffects(input);

  return { event: data, skipped: false };
}

async function enrichSideEffects(input: IngestInput) {
  const admin = getAdminClient();
  const meta = input.metadata ?? {};

  if (input.event_type === "offer_view" && meta.offer_id) {
    const { data: offer } = await admin.from("offers").select("view_count").eq("id", meta.offer_id as string).single();
    if (offer) await admin.from("offers").update({ view_count: (offer.view_count ?? 0) + 1 }).eq("id", meta.offer_id as string);
  }
  if (input.event_type === "offer_click" && meta.offer_id) {
    const { data: offer } = await admin.from("offers").select("click_count").eq("id", meta.offer_id as string).single();
    if (offer) await admin.from("offers").update({ click_count: (offer.click_count ?? 0) + 1 }).eq("id", meta.offer_id as string);
  }
  if ((input.event_type === "visit_intent" || input.event_type === "planning_to_visit") && input.shopper_id) {
    await admin.from("visit_intents").insert({
      store_id: input.store_id,
      shopper_id: input.shopper_id,
      source: (meta.source as string) ?? "store_page",
    });
  }
  if (input.event_type === "wishlist_save" && input.shopper_id) {
    await admin.from("wishlist_items").upsert({
      shopper_id: input.shopper_id,
      store_id: input.store_id,
      catalog_item_id: meta.catalog_item_id as string | undefined,
    }, { onConflict: "shopper_id,store_id,catalog_item_id", ignoreDuplicates: true });
  }
}
