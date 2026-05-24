import { z } from "zod";

export const audienceFilterSchema = z.object({
  segment: z.enum(["all_subscribers", "wishlist_users", "high_intent", "custom"]).default("all_subscribers"),
  custom_user_ids: z.array(z.string().uuid()).optional(),
});

export const createCampaignSchema = z.object({
  store_id: z.string().uuid(),
  title: z.string().min(3).max(120),
  message: z.string().min(10).max(4096),
  channel: z.enum(["whatsapp", "email", "push"]).default("whatsapp"),
  scheduled_at: z.string().datetime().optional(),
  audience_filter: audienceFilterSchema.default({ segment: "all_subscribers" }),
});

export const updateCampaignSchema = createCampaignSchema.partial().omit({ store_id: true });
