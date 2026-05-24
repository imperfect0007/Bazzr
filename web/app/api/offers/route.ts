import { json, withAuth } from "@/lib/api/handler";
import { assertStoreAccess } from "@/lib/rbac/guards";
import { createOfferSchema } from "@/lib/validators/offers";
import { createOffer, listOffers } from "@/services/offers.service";
import type { OfferStatus } from "@/types/database";

export const GET = withAuth(async (ctx, req) => {
  const { searchParams } = new URL(req.url);
  const storeId = searchParams.get("store_id");
  if (!storeId) return json({ error: "store_id required" }, 400);
  await assertStoreAccess({ userId: ctx.userId, profile: ctx.profile }, storeId, "read");
  const status = searchParams.get("status") as OfferStatus | null;
  const offers = await listOffers(storeId, status ?? undefined);
  return json({ offers });
});

export const POST = withAuth(async (ctx, req) => {
  const body = await req.json();
  const parsed = createOfferSchema.safeParse(body);
  if (!parsed.success) return json({ error: parsed.error.flatten() }, 400);

  const { store } = await assertStoreAccess(
    { userId: ctx.userId, profile: ctx.profile },
    parsed.data.store_id,
    "manage"
  );
  const offer = await createOffer(store, ctx.userId, parsed.data);
  return json({ offer }, 201);
});
