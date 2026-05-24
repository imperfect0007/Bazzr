import { createClient } from "@/lib/supabase/server";
import type { Banner, Offer, StoreWithRelations } from "@/types/database";

export type StoreFilters = {
  q?: string;
  category?: string;
  citySlug?: string;
  page?: number;
  pageSize?: number;
};

const PAGE_SIZE = 12;

export async function getApprovedStores(filters: StoreFilters = {}) {
  const supabase = await createClient();
  const page = filters.page ?? 1;
  const from = (page - 1) * (filters.pageSize ?? PAGE_SIZE);
  const to = from + (filters.pageSize ?? PAGE_SIZE) - 1;

  let query = supabase
    .from("stores")
    .select("*, offers(*)", { count: "exact" })
    .eq("status", "approved")
    .order("name");

  if (filters.category && filters.category !== "All") {
    query = query.contains("categories", [filters.category]);
  }

  if (filters.q?.trim()) {
    const q = filters.q.trim();
    query = query.or(`name.ilike.%${q}%,location.ilike.%${q}%,bio.ilike.%${q}%`);
  }

  if (filters.citySlug) {
    const { data: city } = await supabase
      .from("cities")
      .select("id")
      .eq("slug", filters.citySlug)
      .maybeSingle();
    if (city) query = query.eq("city_id", city.id);
  }

  const { data, error, count } = await query.range(from, to);

  if (error) throw error;

  type StoreRow = StoreWithRelations & { offers?: Offer[] };
  const rows = (data ?? []) as StoreRow[];

  const stores = rows.map((s) => ({
    ...s,
    offers: (s.offers ?? [])
      .filter((o) => o.active)
      .sort((a, b) => +new Date(a.expires_at) - +new Date(b.expires_at)),
  })) as StoreWithRelations[];

  return { stores, total: count ?? 0, page, pageSize: filters.pageSize ?? PAGE_SIZE };
}

export async function getStoreBySlug(slug: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("stores")
    .select("*, offers(*), catalog_items(*)")
    .eq("slug", slug)
    .eq("status", "approved")
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  type StoreDetail = StoreWithRelations & {
    offers?: Offer[];
    catalog_items?: { id: string; image_url: string; product_type: string | null; price_range: string | null; sort_order: number | null }[];
  };
  const row = data as StoreDetail;

  return {
    ...row,
    offers: (row.offers ?? [])
      .filter((o) => o.active)
      .sort((a, b) => +new Date(a.expires_at) - +new Date(b.expires_at)),
    catalog: (row.catalog_items ?? []).sort(
      (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)
    ),
  };
}

export async function getHomepageBanners(): Promise<Banner[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("homepage_banners")
    .select("*, stores(name, slug, categories)")
    .eq("active", true)
    .order("sort_order");

  if (error) throw error;

  type BannerRow = Banner & {
    stores?: { name: string; slug: string; categories: string[] } | null;
  };

  return ((data ?? []) as BannerRow[]).map((b) => ({
    ...b,
    store_name: b.stores?.name,
    store_slug: b.stores?.slug,
    category: b.stores?.categories?.[0],
  })) as Banner[];
}

export async function getCities() {
  const supabase = await createClient();
  const { data, error } = await supabase.from("cities").select("*").eq("active", true);
  if (error) throw error;
  return data ?? [];
}
