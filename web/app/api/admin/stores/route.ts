import { json, withAuth } from "@/lib/api/handler";
import { getAdminClient } from "@/lib/db/admin";
import { z } from "zod";

const statusSchema = z.object({
  status: z.enum(["approved", "rejected", "inactive"]),
  reason: z.string().optional(),
});

export const GET = withAuth(
  async () => {
    const admin = getAdminClient();
    const { data: stores } = await admin.from("stores").select("*").order("created_at", { ascending: false }).limit(100);
    const { data: pending } = await admin.from("stores").select("id").eq("status", "pending");
    return json({ stores: stores ?? [], pending_count: pending?.length ?? 0 });
  },
  { roles: ["admin", "super_admin"] }
);

export const PATCH = withAuth(
  async (ctx, req) => {
    const body = await req.json();
    const parsed = statusSchema.safeParse(body);
    if (!parsed.success) return json({ error: parsed.error.flatten() }, 400);

    const storeId = new URL(req.url).searchParams.get("store_id");
    if (!storeId) return json({ error: "store_id query param required" }, 400);

    const admin = getAdminClient();
    const { data, error } = await admin
      .from("stores")
      .update({ status: parsed.data.status, is_active: parsed.data.status === "approved" })
      .eq("id", storeId)
      .select()
      .single();

    if (error) return json({ error: error.message }, 500);

    await admin.from("admin_actions").insert({
      admin_id: ctx.userId,
      action: `store_${parsed.data.status}`,
      target_type: "store",
      target_id: storeId,
      payload: { reason: parsed.data.reason },
    });

    return json({ store: data });
  },
  { roles: ["admin", "super_admin"] }
);
