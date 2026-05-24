import { json, withAuth } from "@/lib/api/handler";
import { assertStoreAccess } from "@/lib/rbac/guards";
import { bulkCatalogSchema, catalogQuerySchema, createCatalogItemSchema } from "@/lib/validators/catalog";
import { bulkCreateCatalog, createCatalogItem, listCatalog } from "@/services/catalog.service";

export const GET = withAuth(async (ctx, req) => {
  const params = Object.fromEntries(new URL(req.url).searchParams);
  const parsed = catalogQuerySchema.safeParse(params);
  if (!parsed.success) return json({ error: parsed.error.flatten() }, 400);

  await assertStoreAccess({ userId: ctx.userId, profile: ctx.profile }, parsed.data.store_id, "read");
  const result = await listCatalog(parsed.data);
  return json(result);
});

export const POST = withAuth(async (ctx, req) => {
  const body = await req.json();

  if (body.items && Array.isArray(body.items)) {
    const parsed = bulkCatalogSchema.safeParse(body);
    if (!parsed.success) return json({ error: parsed.error.flatten() }, 400);
    const { store } = await assertStoreAccess(
      { userId: ctx.userId, profile: ctx.profile },
      parsed.data.store_id,
      "manage"
    );
    const items = await bulkCreateCatalog(store, parsed.data.items);
    return json({ items }, 201);
  }

  const parsed = createCatalogItemSchema.safeParse(body);
  if (!parsed.success) return json({ error: parsed.error.flatten() }, 400);

  const { store } = await assertStoreAccess(
    { userId: ctx.userId, profile: ctx.profile },
    parsed.data.store_id,
    "manage"
  );
  const item = await createCatalogItem(store, parsed.data);
  return json({ item }, 201);
});
