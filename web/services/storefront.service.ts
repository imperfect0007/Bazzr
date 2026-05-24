import { createClient } from "@/lib/supabase/server";
import { ApiError } from "@/lib/rbac/guards";
import type { updateStorefrontSchema, storeSearchSchema } from "@/lib/validators/stores";
import type { z } from "zod";

import type { Database } from "@/types/database";

type UpdateStorefrontInput = z.infer<typeof updateStorefrontSchema>;
type StoreSearchQuery = z.infer<typeof storeSearchSchema>;

export async function updateStorefront(storeId: string, input: UpdateStorefrontInput) {
  const supabase = await createClient();

  if (input.slug) {
    const { data: existing } = await supabase
      .from("stores")
      .select("id")
      .eq("slug", input.slug)
      .neq("id", storeId)
      .maybeSingle();
    if (existing) throw new ApiError("Slug already taken", 409);
  }

  const patch: Database["public"]["Tables"]["stores"]["Update"] = {
    updated_at: new Date().toISOString(),
  };
  if (input.name) patch.name = input.name;
  if (input.slug) patch.slug = input.slug;
  if (input.description) patch.bio = input.description;
  if (input.whatsapp_number) patch.whatsapp_e164 = input.whatsapp_number;
  if (input.email) patch.email = input.email;
  if (input.city) patch.location = input.city;
  if (input.locality) patch.locality = input.locality;
  if (input.address) patch.address = input.address;
  if (input.categories) patch.categories = input.categories;
  if (input.open_hours_json) patch.open_hours_json = input.open_hours_json as Database["public"]["Tables"]["stores"]["Update"]["open_hours_json"];
  if (input.logo_url) patch.logo_url = input.logo_url;
  if (input.banner_url) patch.cover_url = input.banner_url;

  const { data, error } = await supabase.from("stores").update(patch).eq("id", storeId).select().single();
  if (error) throw error;
  return data;
}

export async function searchStores(query: StoreSearchQuery) {
  const supabase = await createClient();
  const from = (query.page - 1) * query.limit;
  const to = from + query.limit - 1;

  let q = supabase
    .from("stores")
    .select("*, offers(id, active, expires_at)", { count: "exact" })
    .eq("status", "approved")
    .eq("is_active", true)
    .order("name")
    .range(from, to);

  if (query.q) q = q.or(`name.ilike.%${query.q}%,bio.ilike.%${query.q}%`);
  if (query.city) q = q.ilike("location", `%${query.city}%`);
  if (query.locality) q = q.ilike("locality", `%${query.locality}%`);
  if (query.category) q = q.contains("categories", [query.category]);

  const { data, error, count } = await q;
  if (error) throw error;

  let stores = data ?? [];
  if (query.has_offers) {
    stores = stores.filter((s) => {
      const offers = (s as { offers?: { active: boolean; expires_at: string }[] }).offers ?? [];
      return offers.some((o) => o.active && new Date(o.expires_at) > new Date());
    });
  }

  return { stores, total: count ?? 0, page: query.page, limit: query.limit };
}
