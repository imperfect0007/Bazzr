import { json, withAuth } from "@/lib/api/handler";
import { assertStoreAccess, ApiError } from "@/lib/rbac/guards";
import { createClient } from "@/lib/supabase/server";
import { cancelCampaign, sendCampaignNow } from "@/services/campaigns.service";

async function getCampaignStoreId(campaignId: string) {
  const supabase = await createClient();
  const { data } = await supabase.from("campaigns").select("store_id").eq("id", campaignId).single();
  if (!data) throw new ApiError("Campaign not found", 404);
  return data.store_id;
}

export const POST = withAuth(async (ctx, req) => {
  const parts = new URL(req.url).pathname.split("/");
  const campaignId = parts[parts.length - 2]!;
  const action = parts[parts.length - 1]!;

  const storeId = await getCampaignStoreId(campaignId);
  await assertStoreAccess({ userId: ctx.userId, profile: ctx.profile }, storeId, "manage");

  if (action === "send") {
    const result = await sendCampaignNow(campaignId, storeId);
    return json(result);
  }
  if (action === "cancel") {
    const campaign = await cancelCampaign(campaignId);
    return json({ campaign });
  }

  return json({ error: "Unknown action" }, 400);
});
