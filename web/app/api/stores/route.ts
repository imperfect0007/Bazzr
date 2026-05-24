import { json, withAuth } from "@/lib/api/handler";
import { assertStoreAccess, getStoreForUser } from "@/lib/rbac/guards";
import { updateStorefrontSchema, storeSearchSchema } from "@/lib/validators/stores";
import { searchStores, updateStorefront } from "@/services/storefront.service";

export const GET = async (req: Request) => {
  const params = Object.fromEntries(new URL(req.url).searchParams);
  const parsed = storeSearchSchema.safeParse(params);
  if (!parsed.success) return json({ error: parsed.error.flatten() }, 400);
  const result = await searchStores(parsed.data);
  return json(result);
};

export const PATCH = withAuth(async (ctx, req) => {
  const body = await req.json();
  const parsed = updateStorefrontSchema.safeParse(body);
  if (!parsed.success) return json({ error: parsed.error.flatten() }, 400);

  const store = await getStoreForUser(ctx.userId);
  if (!store) return json({ error: "No store found" }, 404);

  await assertStoreAccess({ userId: ctx.userId, profile: ctx.profile }, store.id, "manage");
  const updated = await updateStorefront(store.id, parsed.data);
  return json({ store: updated });
});
