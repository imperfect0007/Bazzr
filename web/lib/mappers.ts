import type { StoreCard, StoreDetail, Banner } from "@/lib/types";
import type { StoreWithRelations } from "@/types/database";

export function toStoreCard(s: StoreWithRelations): StoreCard {
  return {
    id: s.id,
    slug: s.slug,
    name: s.name,
    location: s.location,
    categories: s.categories,
    bio: s.bio ?? undefined,
    open_hours: s.open_hours ?? undefined,
    whatsapp_e164: s.whatsapp_e164 ?? undefined,
    cover_url: s.cover_url,
    offers: s.offers,
  };
}

export function toStoreDetail(
  s: StoreWithRelations & { catalog?: { id: string; store_id: string; image_url: string; product_type: string | null; price_range: string | null }[] }
): StoreDetail {
  return {
    ...toStoreCard(s),
    offers: s.offers ?? [],
    catalog: (s.catalog ?? s.catalog_items ?? []).map((c) => ({
      id: c.id,
      store_id: c.store_id,
      image_url: c.image_url,
      product_type: c.product_type,
      price_range: c.price_range,
    })),
  };
}

export function toBannerRow(b: {
  id: string;
  store_id: string | null;
  headline: string;
  subline: string | null;
  gradient_key: string | null;
  store_name?: string;
  store_slug?: string;
  category?: string;
}): Banner {
  return {
    id: b.id,
    store_id: b.store_id ?? "",
    headline: b.headline,
    subline: b.subline ?? "",
    gradient: b.gradient_key ?? "b1",
    store_name: b.store_name,
    store_slug: b.store_slug,
    category: b.category,
  };
}
