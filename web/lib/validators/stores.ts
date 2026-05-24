import { z } from "zod";

export const updateStorefrontSchema = z.object({
  name: z.string().min(2).max(80).optional(),
  slug: z
    .string()
    .min(3)
    .max(64)
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase alphanumeric with hyphens")
    .optional(),
  description: z.string().max(2000).optional(),
  whatsapp_number: z.string().max(20).optional(),
  email: z.string().email().optional(),
  city: z.string().max(64).optional(),
  locality: z.string().max(64).optional(),
  address: z.string().max(256).optional(),
  categories: z.array(z.string()).max(10).optional(),
  open_hours_json: z.record(z.string(), z.unknown()).optional(),
  logo_url: z.string().url().optional(),
  banner_url: z.string().url().optional(),
});

export const storeSearchSchema = z.object({
  q: z.string().optional(),
  category: z.string().optional(),
  city: z.string().optional(),
  locality: z.string().optional(),
  has_offers: z.coerce.boolean().optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20),
});
