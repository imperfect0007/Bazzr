import { z } from "zod";

/** API-facing event names (mapped to DB enum in ingest layer) */
export const eventTypeSchema = z.enum([
  "visit_intent",
  "planning_to_visit",
  "wishlist_save",
  "offer_view",
  "offer_click",
  "catalog_view",
  "catalog_click",
  "alert_subscribe",
  "alert_open",
  "storefront_view",
]);

export const ingestEventSchema = z.object({
  store_id: z.string().uuid(),
  event_type: eventTypeSchema,
  metadata: z.record(z.string(), z.unknown()).default({}),
  dedup_key: z.string().max(128).optional(),
});

export const visitIntentSchema = z.object({
  store_id: z.string().uuid(),
  source: z.enum(["homepage", "store_page", "campaign", "search"]).default("store_page"),
});
