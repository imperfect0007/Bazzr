import { createClient } from "@/lib/supabase/server";
import { ApiError } from "@/lib/rbac/guards";
import { enforceCatalogLimit, getStoreTier } from "@/lib/subscriptions/enforce";
import type { createCatalogItemSchema, catalogQuerySchema } from "@/lib/validators/catalog";
import type { z } from "zod";
import type { CatalogItem, Store, Database } from "@/types/database";

type CatalogQuery = z.infer<typeof catalogQuerySchema>;
type CreateCatalogItemInput = z.infer<typeof createCatalogItemSchema>;

export async function listCatalog(query: CatalogQuery) {
  const supabase = await createClient();
  const from = (query.page - 1) * query.limit;
  const to = from + query.limit - 1;

  let q = supabase
    .from("catalog_items")
    .select("*", { count: "exact" })
    .eq("store_id", query.store_id)
    .order("sort_order", { ascending: true })
    .range(from, to);

  if (query.category) q = q.eq("category", query.category);
  if (query.featured) q = q.eq("is_featured", true);
  if (query.q) {
    q = q.or(`title.ilike.%${query.q}%,product_type.ilike.%${query.q}%`);
  }

  const { data, error, count } = await q;
  if (error) throw error;

  return { items: (data ?? []) as CatalogItem[], total: count ?? 0, page: query.page, limit: query.limit };
}

export async function createCatalogItem(store: Store, input: CreateCatalogItemInput) {
  const tier = await getStoreTier(store);
  await enforceCatalogLimit(store.id, tier);

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("catalog_items")
    .insert({
      store_id: store.id,
      title: input.title,
      product_type: input.title,
      description: input.description,
      image_url: input.image_url ?? "https://placehold.co/400x400?text=Product",
      category: input.category,
      price: input.price,
      price_range: input.price != null ? String(input.price) : null,
      tags: input.tags,
      is_featured: input.is_featured,
    })
    .select()
    .single();

  if (error) throw error;
  return data as CatalogItem;
}

export async function updateCatalogItem(itemId: string, input: Partial<CreateCatalogItemInput>) {
  const supabase = await createClient();
  const patch: Database["public"]["Tables"]["catalog_items"]["Update"] = {
    updated_at: new Date().toISOString(),
  };
  if (input.title) {
    patch.title = input.title;
    patch.product_type = input.title;
  }
  if (input.description !== undefined) patch.description = input.description;
  if (input.image_url) patch.image_url = input.image_url;
  if (input.category !== undefined) patch.category = input.category;
  if (input.price !== undefined) {
    patch.price = input.price;
    patch.price_range = String(input.price);
  }
  if (input.tags) patch.tags = input.tags;
  if (input.is_featured !== undefined) patch.is_featured = input.is_featured;

  const { data, error } = await supabase.from("catalog_items").update(patch).eq("id", itemId).select().single();
  if (error) throw error;
  return data as CatalogItem;
}

export async function bulkCreateCatalog(store: Store, items: Omit<CreateCatalogItemInput, "store_id">[]) {
  const tier = await getStoreTier(store);
  await enforceCatalogLimit(store.id, tier, items.length);

  const supabase = await createClient();
  const rows = items.map((item, i) => ({
    store_id: store.id,
    title: item.title,
    product_type: item.title,
    description: item.description,
    image_url: item.image_url ?? "https://placehold.co/400x400?text=Product",
    category: item.category,
    price: item.price,
    price_range: item.price != null ? String(item.price) : null,
    tags: item.tags ?? [],
    is_featured: item.is_featured ?? false,
    sort_order: i,
  }));

  const { data, error } = await supabase.from("catalog_items").insert(rows).select();
  if (error) throw error;
  return (data ?? []) as CatalogItem[];
}

export async function deleteCatalogItem(itemId: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("catalog_items").delete().eq("id", itemId);
  if (error) throw error;
}
