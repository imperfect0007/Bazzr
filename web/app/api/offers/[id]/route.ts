import { json, withAuth } from "@/lib/api/handler";
import { assertStoreAccess, ApiError } from "@/lib/rbac/guards";
import { updateOfferSchema } from "@/lib/validators/offers";
import { createClient } from "@/lib/supabase/server";
import {
  deleteOffer,
  updateOffer,
} from "@/services/offers.service";

async function getOfferStoreId(offerId: string) {
  const supabase = await createClient();
  const { data } = await supabase.from("offers").select("store_id").eq("id", offerId).single();
  if (!data) throw new ApiError("Offer not found", 404);
  return data.store_id;
}

export const GET = withAuth(async (_ctx, req) => {
  const offerId = new URL(req.url).pathname.split("/").pop()!;
  const storeId = await getOfferStoreId(offerId);
  await assertStoreAccess({ userId: _ctx.userId, profile: _ctx.profile }, storeId, "read");
  const supabase = await createClient();
  const { data, error } = await supabase.from("offers").select("*").eq("id", offerId).single();
  if (error || !data) return json({ error: "Not found" }, 404);
  return json({ offer: data });
});

export const PATCH = withAuth(async (ctx, req) => {
  const offerId = new URL(req.url).pathname.split("/").slice(-1)[0]!;
  const storeId = await getOfferStoreId(offerId);
  await assertStoreAccess({ userId: ctx.userId, profile: ctx.profile }, storeId, "manage");

  const body = await req.json();
  const parsed = updateOfferSchema.safeParse(body);
  if (!parsed.success) return json({ error: parsed.error.flatten() }, 400);

  const offer = await updateOffer(offerId, parsed.data);
  return json({ offer });
});

export const DELETE = withAuth(async (ctx, req) => {
  const offerId = new URL(req.url).pathname.split("/").pop()!;
  const storeId = await getOfferStoreId(offerId);
  await assertStoreAccess({ userId: ctx.userId, profile: ctx.profile }, storeId, "manage");
  await deleteOffer(offerId);
  return json({ ok: true });
});
