import { json, withAuth } from "@/lib/api/handler";
import { assertStoreAccess } from "@/lib/rbac/guards";
import { createClient } from "@/lib/supabase/server";
import { uploadStoreAsset } from "@/lib/storage/upload";

export const POST = withAuth(async (ctx, req) => {
  const form = await req.formData();
  const storeId = form.get("store_id") as string;
  const bucket = (form.get("bucket") as "catalog-images" | "store-assets") ?? "catalog-images";
  const file = form.get("file") as File | null;

  if (!storeId || !file) return json({ error: "store_id and file required" }, 400);
  await assertStoreAccess({ userId: ctx.userId, profile: ctx.profile }, storeId, "manage");

  try {
    const result = await uploadStoreAsset(storeId, file, bucket);
    return json(result, 201);
  } catch (e) {
    const message = e instanceof Error ? e.message : "Upload failed";
    return json({ error: message }, 400);
  }
});

export const GET = withAuth(async (ctx, req) => {
  const storeId = new URL(req.url).searchParams.get("store_id");
  if (!storeId) return json({ error: "store_id required" }, 400);
  await assertStoreAccess({ userId: ctx.userId, profile: ctx.profile }, storeId, "read");

  const supabase = await createClient();
  const { data: deliveries } = await supabase
    .from("notification_deliveries")
    .select("*, campaigns(title, channel, sent_at)")
    .order("created_at", { ascending: false })
    .limit(50);

  return json({ deliveries: deliveries ?? [] });
});
