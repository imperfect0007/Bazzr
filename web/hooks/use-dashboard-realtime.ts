"use client";

import { useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import type { RealtimeChannel } from "@supabase/supabase-js";

export type DashboardRealtimeEvent =
  | { type: "visit_intent"; payload: unknown }
  | { type: "wishlist_save"; payload: unknown }
  | { type: "alert_subscribe"; payload: unknown }
  | { type: "campaign_delivery"; payload: unknown };

export function useDashboardRealtime(
  storeId: string | undefined,
  onEvent: (event: DashboardRealtimeEvent) => void
) {
  useEffect(() => {
    if (!storeId || process.env.NEXT_PUBLIC_UI_ONLY === "true") return;

    const supabase = createClient();
    let channel: RealtimeChannel;

    channel = supabase
      .channel(`dashboard:${storeId}`)
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "shopper_events", filter: `store_id=eq.${storeId}` },
        (payload) => {
          const row = payload.new as { event_type: string };
          if (row.event_type === "planning_to_visit") {
            onEvent({ type: "visit_intent", payload: payload.new });
          } else if (row.event_type === "wishlist_save") {
            onEvent({ type: "wishlist_save", payload: payload.new });
          } else if (row.event_type === "alert_subscribe") {
            onEvent({ type: "alert_subscribe", payload: payload.new });
          }
        }
      )
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "notification_deliveries" },
        (payload) => onEvent({ type: "campaign_delivery", payload: payload.new })
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [storeId, onEvent]);
}
