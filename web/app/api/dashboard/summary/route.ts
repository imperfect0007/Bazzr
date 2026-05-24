import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getStoreDashboardSummary } from "@/services/dashboard.service";

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const summary = await getStoreDashboardSummary(user.id);
    if (!summary) {
      return NextResponse.json({ error: "No store found" }, { status: 404 });
    }

    return NextResponse.json({
      store: {
        id: summary.store.id,
        name: summary.store.name,
        subscription_tier: summary.store.subscription_tier,
        trial_ends_at: summary.store.trial_ends_at,
      },
      stats: summary.stats,
      recent_intents: summary.recent_intents,
      offers: summary.offers,
      catalog_count: summary.catalog_count,
      drops: summary.drops,
    });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Failed to load dashboard";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
