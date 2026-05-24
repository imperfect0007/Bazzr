import { json, withAuth } from "@/lib/api/handler";
import { assertStoreAccess } from "@/lib/rbac/guards";
import { getAnalyticsOverview, getDailySeries, getTopCatalogItems } from "@/lib/analytics/aggregate";
import type { AnalyticsRange } from "@/lib/analytics/aggregate";

export const GET = withAuth(async (ctx, req) => {
  const { searchParams } = new URL(req.url);
  const storeId = searchParams.get("store_id");
  if (!storeId) return json({ error: "store_id required" }, 400);

  await assertStoreAccess({ userId: ctx.userId, profile: ctx.profile }, storeId, "read");

  const range = (searchParams.get("range") ?? "30d") as AnalyticsRange;
  const [overview, series, topProducts] = await Promise.all([
    getAnalyticsOverview(storeId, range),
    getDailySeries(storeId, range === "7d" ? 7 : range === "30d" ? 30 : 90),
    getTopCatalogItems(storeId),
  ]);

  return json({ overview, series, topProducts });
});
