import { createClient } from "@/lib/supabase/server";

export async function getAdminOverview() {
  const supabase = await createClient();

  const [pending, approved, shoppers, intents] = await Promise.all([
    supabase.from("stores").select("id", { count: "exact", head: true }).eq("status", "pending"),
    supabase.from("stores").select("id", { count: "exact", head: true }).eq("status", "approved"),
    supabase.from("profiles").select("id", { count: "exact", head: true }).eq("role", "shopper"),
    supabase.from("shopper_events").select("id", { count: "exact", head: true }),
  ]);

  return {
    pending_stores: pending.count ?? 0,
    approved_stores: approved.count ?? 0,
    shoppers: shoppers.count ?? 0,
    visit_intents_total: intents.count ?? 0,
  };
}

export async function getAdminStores() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("stores")
    .select("id, name, slug, location, status, subscription_tier")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data ?? [];
}

export async function setStoreStatus(storeId: string, status: "approved" | "rejected" | "inactive") {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { error } = await supabase.from("stores").update({ status }).eq("id", storeId);
  if (error) throw error;

  if (user) {
    await supabase.from("admin_actions").insert({
      admin_id: user.id,
      action: `store_${status}`,
      target_type: "store",
      target_id: storeId,
    });
  }
}
