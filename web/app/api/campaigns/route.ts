import { json, withAuth } from "@/lib/api/handler";
import { assertStoreAccess } from "@/lib/rbac/guards";
import { createCampaignSchema } from "@/lib/validators/campaigns";
import { createCampaign, listCampaigns } from "@/services/campaigns.service";

export const GET = withAuth(async (ctx, req) => {
  const storeId = new URL(req.url).searchParams.get("store_id");
  if (!storeId) return json({ error: "store_id required" }, 400);
  await assertStoreAccess({ userId: ctx.userId, profile: ctx.profile }, storeId, "read");
  const campaigns = await listCampaigns(storeId);
  return json({ campaigns });
});

export const POST = withAuth(async (ctx, req) => {
  const body = await req.json();
  const parsed = createCampaignSchema.safeParse(body);
  if (!parsed.success) return json({ error: parsed.error.flatten() }, 400);

  const { store } = await assertStoreAccess(
    { userId: ctx.userId, profile: ctx.profile },
    parsed.data.store_id,
    "manage"
  );
  const campaign = await createCampaign(store, ctx.userId, parsed.data);
  return json({ campaign }, 201);
});
