import { json, withAuth } from "@/lib/api/handler";
import { assertStoreAccess, getStoreForUser } from "@/lib/rbac/guards";
import { getSubscription, createCheckoutSession } from "@/services/subscriptions.service";
import { z } from "zod";

const checkoutSchema = z.object({
  tier: z.enum(["spotlight", "amplify"]),
  return_url: z.string().url(),
});

export const GET = withAuth(async (ctx) => {
  const store = await getStoreForUser(ctx.userId);
  if (!store) return json({ error: "No store found" }, 404);
  const subscription = await getSubscription(store.id);
  return json({
    tier: store.subscription_tier,
    trial_ends_at: store.trial_ends_at,
    subscription,
  });
});

export const POST = withAuth(async (ctx, req) => {
  const body = await req.json();
  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) return json({ error: parsed.error.flatten() }, 400);

  const store = await getStoreForUser(ctx.userId);
  if (!store) return json({ error: "No store found" }, 404);

  await assertStoreAccess({ userId: ctx.userId, profile: ctx.profile }, store.id, "billing");
  const session = await createCheckoutSession(store, parsed.data.tier, parsed.data.return_url);
  return json(session);
});
