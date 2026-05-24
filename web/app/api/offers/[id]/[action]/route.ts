import { json, withAuth } from "@/lib/api/handler";
import { assertStoreAccess } from "@/lib/rbac/guards";
import { createClient } from "@/lib/supabase/server";
import { setOfferStatus } from "@/services/offers.service";

async function resolveOffer(offerId: string) {
  const supabase = await createClient();
  const { data } = await supabase.from("offers").select("store_id").eq("id", offerId).single();
  return data;
}

export const POST = withAuth(async (ctx, req) => {
  const parts = new URL(req.url).pathname.split("/");
  const offerId = parts[parts.length - 2]!;
  const action = parts[parts.length - 1]!;
  const offer = await resolveOffer(offerId);
  if (!offer) return json({ error: "Not found" }, 404);

  await assertStoreAccess({ userId: ctx.userId, profile: ctx.profile }, offer.store_id, "manage");

  if (action === "pause") {
    const updated = await setOfferStatus(offerId, "paused");
    return json({ offer: updated });
  }
  if (action === "resume") {
    const updated = await setOfferStatus(offerId, "active");
    return json({ offer: updated });
  }
  if (action === "archive") {
    const updated = await setOfferStatus(offerId, "archived");
    return json({ offer: updated });
  }
  if (action === "duplicate") {
    const { duplicateOffer } = await import("@/services/offers.service");
    const copy = await duplicateOffer(offerId, ctx.userId);
    return json({ offer: copy }, 201);
  }

  return json({ error: "Unknown action" }, 400);
});
