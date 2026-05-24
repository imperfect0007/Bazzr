import { createClient } from "@/lib/supabase/server";
import { getAdminClient } from "@/lib/db/admin";
import { ApiError } from "@/lib/rbac/guards";
import { enforceOfferLimit, getStoreTier } from "@/lib/subscriptions/enforce";
import type { CreateOfferInput, UpdateOfferInput } from "@/lib/validators/offers";
import type { Offer, OfferStatus, Store, Database } from "@/types/database";

function validateDiscount(input: Pick<CreateOfferInput, "discount_type" | "discount_value">) {
  if (input.discount_type === "percentage" && input.discount_value != null) {
    if (input.discount_value <= 0 || input.discount_value > 100) {
      throw new ApiError("Percentage discount must be between 1 and 100");
    }
  }
  if (input.discount_type === "flat" && input.discount_value != null && input.discount_value <= 0) {
    throw new ApiError("Flat discount must be positive");
  }
}

function validateDates(start?: string, expiry?: string) {
  if (start && expiry && new Date(start) >= new Date(expiry)) {
    throw new ApiError("Expiry must be after start date");
  }
}

export async function listOffers(storeId: string, status?: OfferStatus) {
  const supabase = await createClient();
  let q = supabase.from("offers").select("*").eq("store_id", storeId).order("created_at", { ascending: false });
  if (status) q = q.eq("status", status);
  const { data, error } = await q;
  if (error) throw error;
  return (data ?? []) as Offer[];
}

export async function createOffer(store: Store, userId: string, input: CreateOfferInput) {
  validateDiscount(input);
  validateDates(input.start_date, input.expiry_date);
  const tier = await getStoreTier(store);
  await enforceOfferLimit(store.id, tier);

  const supabase = await createClient();
  const expiresAt = input.expiry_date ?? new Date(Date.now() + 30 * 864e5).toISOString();
  const isActive = input.status === "active";

  const { data, error } = await supabase
    .from("offers")
    .insert({
      store_id: store.id,
      title: input.title,
      description: input.description,
      discount_type: input.discount_type,
      discount_value: input.discount_value,
      min_spend: input.min_spend,
      banner_image: input.banner_image,
      start_date: input.start_date ?? new Date().toISOString(),
      expires_at: expiresAt,
      status: input.status,
      active: isActive,
      created_by: userId,
    })
    .select()
    .single();

  if (error) throw error;
  return data as Offer;
}

export async function updateOffer(offerId: string, input: UpdateOfferInput) {
  if (input.discount_type || input.discount_value) {
    validateDiscount({
      discount_type: input.discount_type ?? "percentage",
      discount_value: input.discount_value,
    });
  }
  validateDates(input.start_date, input.expiry_date);

  const supabase = await createClient();
  const patch: Database["public"]["Tables"]["offers"]["Update"] = {
    updated_at: new Date().toISOString(),
  };
  if (input.title !== undefined) patch.title = input.title;
  if (input.description !== undefined) patch.description = input.description;
  if (input.discount_type !== undefined) patch.discount_type = input.discount_type;
  if (input.discount_value !== undefined) patch.discount_value = input.discount_value;
  if (input.min_spend !== undefined) patch.min_spend = input.min_spend;
  if (input.banner_image !== undefined) patch.banner_image = input.banner_image;
  if (input.start_date !== undefined) patch.start_date = input.start_date;
  if (input.expiry_date !== undefined) patch.expires_at = input.expiry_date;
  if (input.status !== undefined) {
    patch.status = input.status;
    patch.active = input.status === "active";
  }

  const { data, error } = await supabase.from("offers").update(patch).eq("id", offerId).select().single();
  if (error) throw error;
  return data as Offer;
}

export async function setOfferStatus(offerId: string, status: OfferStatus) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("offers")
    .update({ status, active: status === "active", updated_at: new Date().toISOString() })
    .eq("id", offerId)
    .select()
    .single();
  if (error) throw error;
  return data as Offer;
}

export async function duplicateOffer(offerId: string, userId: string) {
  const supabase = await createClient();
  const { data: source, error } = await supabase.from("offers").select("*").eq("id", offerId).single();
  if (error || !source) throw new ApiError("Offer not found", 404);

  const { data: store } = await supabase.from("stores").select("*").eq("id", source.store_id).single();
  if (!store) throw new ApiError("Store not found", 404);

  const tier = await getStoreTier(store as Store);
  await enforceOfferLimit(source.store_id, tier);

  const { data, error: insertErr } = await supabase
    .from("offers")
    .insert({
      store_id: source.store_id,
      title: `${source.title} (Copy)`,
      description: source.description,
      discount_type: source.discount_type,
      discount_value: source.discount_value,
      min_spend: source.min_spend,
      banner_image: source.banner_image,
      expires_at: source.expires_at,
      status: "draft",
      active: false,
      created_by: userId,
    })
    .select()
    .single();

  if (insertErr) throw insertErr;
  return data as Offer;
}

export async function deleteOffer(offerId: string) {
  const admin = getAdminClient();
  const { error } = await admin.from("offers").delete().eq("id", offerId);
  if (error) throw error;
}

export async function expireStaleOffers() {
  const admin = getAdminClient();
  await admin
    .from("offers")
    .update({ status: "expired", active: false })
    .lt("expires_at", new Date().toISOString())
    .in("status", ["active", "paused"]);
}
