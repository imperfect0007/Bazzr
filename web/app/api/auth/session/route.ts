import { json, withAuth } from "@/lib/api/handler";
import { getSession } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

export const GET = withAuth(async (ctx) => {
  const supabase = await createClient();
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", ctx.userId).single();
  const store =
    profile?.role === "store_owner"
      ? (await supabase.from("stores").select("id, name, slug, status").eq("owner_id", ctx.userId).maybeSingle()).data
      : null;

  return json({
    user: { id: ctx.userId, email: (await getSession())?.email },
    profile,
    store,
    onboarding_complete: profile?.role === "store_owner" ? !!store : true,
  });
});
