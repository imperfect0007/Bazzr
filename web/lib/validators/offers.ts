import { z } from "zod";

export const discountTypeSchema = z.enum(["percentage", "flat", "bogo", "bundle"]);

export const createOfferSchema = z.object({
  store_id: z.string().uuid(),
  title: z.string().min(3).max(120),
  description: z.string().max(2000).optional(),
  discount_type: discountTypeSchema,
  discount_value: z.number().positive().optional(),
  min_spend: z.number().min(0).optional(),
  banner_image: z.string().url().optional(),
  start_date: z.string().datetime().optional(),
  expiry_date: z.string().datetime().optional(),
  status: z.enum(["draft", "active", "paused"]).default("draft"),
});

export const updateOfferSchema = createOfferSchema.partial().omit({ store_id: true });

export type CreateOfferInput = z.infer<typeof createOfferSchema>;
export type UpdateOfferInput = z.infer<typeof updateOfferSchema>;
