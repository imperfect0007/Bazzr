import { json, withAuth } from "@/lib/api/handler";
import { assertStoreAccess, ApiError } from "@/lib/rbac/guards";
import { updateCatalogItemSchema } from "@/lib/validators/catalog";
import { createClient } from "@/lib/supabase/server";
import { deleteCatalogItem, updateCatalogItem } from "@/services/catalog.service";

async function getItemStoreId(itemId: string) {
  const supabase = await createClient();
  const { data } = await supabase.from("catalog_items").select("store_id").eq("id", itemId).single();
  if (!data) throw new ApiError("Item not found", 404);
  return data.store_id;
}

export const PATCH = withAuth(async (ctx, req) => {
  const itemId = new URL(req.url).pathname.split("/").pop()!;
  const storeId = await getItemStoreId(itemId);
  await assertStoreAccess({ userId: ctx.userId, profile: ctx.profile }, storeId, "manage");

  const body = await req.json();
  const parsed = updateCatalogItemSchema.safeParse(body);
  if (!parsed.success) return json({ error: parsed.error.flatten() }, 400);

  const item = await updateCatalogItem(itemId, parsed.data);
  return json({ item });
});

export const DELETE = withAuth(async (ctx, req) => {
  const itemId = new URL(req.url).pathname.split("/").pop()!;
  const storeId = await getItemStoreId(itemId);
  await assertStoreAccess({ userId: ctx.userId, profile: ctx.profile }, storeId, "manage");
  await deleteCatalogItem(itemId);
  return json({ ok: true });
});
