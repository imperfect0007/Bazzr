import { createClient } from "@/lib/supabase/server";
import { getAdminClient } from "@/lib/db/admin";
import { queueCampaignAudience, processCampaignDeliveries } from "@/lib/notifications/queue";
import { enforceFeature, getStoreTier } from "@/lib/subscriptions/enforce";
import type { createCampaignSchema } from "@/lib/validators/campaigns";
import type { z } from "zod";
import type { Store } from "@/types/database";

type CreateCampaignInput = z.infer<typeof createCampaignSchema>;

export async function listCampaigns(storeId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("campaigns")
    .select("*")
    .eq("store_id", storeId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function createCampaign(store: Store, userId: string, input: CreateCampaignInput) {
  const tier = await getStoreTier(store);
  await enforceFeature(tier, "campaigns");

  const supabase = await createClient();
  const status = input.scheduled_at ? "scheduled" : "draft";

  const { data, error } = await supabase
    .from("campaigns")
    .insert({
      store_id: store.id,
      title: input.title,
      message: input.message,
      channel: input.channel,
      scheduled_at: input.scheduled_at,
      status,
      audience_filter_json: input.audience_filter,
      created_by: userId,
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function sendCampaignNow(campaignId: string, storeId: string) {
  const admin = getAdminClient();
  const { data: campaign } = await admin.from("campaigns").select("*").eq("id", campaignId).single();
  if (!campaign) throw new Error("Campaign not found");

  const filter = campaign.audience_filter_json as { segment: string; custom_user_ids?: string[] };
  await queueCampaignAudience(campaignId, storeId, filter);
  return processCampaignDeliveries(campaignId);
}

export async function cancelCampaign(campaignId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("campaigns")
    .update({ status: "cancelled", updated_at: new Date().toISOString() })
    .eq("id", campaignId)
    .select()
    .single();
  if (error) throw error;
  return data;
}
