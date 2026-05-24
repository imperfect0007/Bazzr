import { getAdminClient } from "@/lib/db/admin";
import { getProvider } from "@/lib/notifications/providers";

const MAX_RETRIES = 3;

export async function processCampaignDeliveries(campaignId: string) {
  const admin = getAdminClient();

  const { data: campaign } = await admin.from("campaigns").select("*").eq("id", campaignId).single();
  if (!campaign) throw new Error("Campaign not found");

  await admin.from("campaigns").update({ status: "sending" }).eq("id", campaignId);

  const { data: pending } = await admin
    .from("notification_deliveries")
    .select("*")
    .eq("campaign_id", campaignId)
    .eq("status", "queued");

  let failed = 0;
  const provider = getProvider(campaign.channel);

  for (const delivery of pending ?? []) {
    let to: string | undefined;
    if (delivery.shopper_id) {
      const { data: profile } = await admin
        .from("profiles")
        .select("phone")
        .eq("id", delivery.shopper_id)
        .maybeSingle();
      if (campaign.channel === "whatsapp") {
        to = profile?.phone ?? undefined;
      } else if (campaign.channel === "email") {
        const { data: authUser } = await admin.auth.admin.getUserById(delivery.shopper_id);
        to = authUser.user?.email ?? undefined;
      }
    }

    if (!to) {
      await admin.from("notification_deliveries").update({ status: "failed", error_message: "No contact" }).eq("id", delivery.id);
      failed++;
      continue;
    }

    let attempt = 0;
    let success = false;
    let lastError: string | undefined;

    while (attempt < MAX_RETRIES && !success) {
      attempt++;
      const result = await provider.send({
        to,
        body: campaign.message,
        subject: campaign.title,
      });
      success = result.success;
      lastError = result.error;
      if (success) {
        await admin
          .from("notification_deliveries")
          .update({ status: "delivered", delivered_at: new Date().toISOString() })
          .eq("id", delivery.id);
      } else if (attempt >= MAX_RETRIES) {
        await admin
          .from("notification_deliveries")
          .update({ status: "failed", error_message: lastError })
          .eq("id", delivery.id);
        failed++;
      }
    }
  }

  await admin
    .from("campaigns")
    .update({
      status: failed === (pending?.length ?? 0) ? "failed" : "sent",
      sent_at: new Date().toISOString(),
    })
    .eq("id", campaignId);

  return { processed: pending?.length ?? 0, failed };
}

export async function queueCampaignAudience(campaignId: string, storeId: string, filter: { segment: string; custom_user_ids?: string[] }) {
  const admin = getAdminClient();
  let shopperIds: string[] = [];

  if (filter.segment === "all_subscribers") {
    const { data } = await admin.from("alert_subscriptions").select("shopper_id").eq("store_id", storeId).eq("is_active", true);
    shopperIds = (data ?? []).map((r) => r.shopper_id);
  } else if (filter.segment === "wishlist_users") {
    const { data } = await admin.from("wishlist_items").select("shopper_id").eq("store_id", storeId);
    shopperIds = [...new Set((data ?? []).map((r) => r.shopper_id))];
  } else if (filter.segment === "high_intent") {
    const since = new Date();
    since.setDate(since.getDate() - 14);
    const { data } = await admin
      .from("visit_intents")
      .select("shopper_id")
      .eq("store_id", storeId)
      .gte("created_at", since.toISOString());
    shopperIds = [...new Set((data ?? []).map((r) => r.shopper_id))];
  } else if (filter.custom_user_ids?.length) {
    shopperIds = filter.custom_user_ids;
  }

  const { data: campaign } = await admin.from("campaigns").select("channel").eq("id", campaignId).single();
  if (!campaign) throw new Error("Campaign not found");

  const rows = shopperIds.map((shopper_id) => ({
    campaign_id: campaignId,
    shopper_id,
    channel: campaign.channel,
    status: "queued" as const,
  }));

  if (rows.length) {
    await admin.from("notification_deliveries").insert(rows);
  }

  return { queued: rows.length };
}
