import { z } from "zod";

export const createCatalogItemSchema = z.object({
  store_id: z.string().uuid(),
  title: z.string().min(2).max(120),
  description: z.string().max(2000).optional(),
  image_url: z.string().url().optional(),
  category: z.string().max(64).optional(),
  price: z.number().min(0).optional(),
  tags: z.array(z.string().max(32)).max(20).default([]),
  is_featured: z.boolean().default(false),
});

export const updateCatalogItemSchema = createCatalogItemSchema.partial().omit({ store_id: true });

export const catalogQuerySchema = z.object({
  store_id: z.string().uuid(),
  q: z.string().optional(),
  category: z.string().optional(),
  featured: z.coerce.boolean().optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export const bulkCatalogSchema = z.object({
  store_id: z.string().uuid(),
  items: z.array(createCatalogItemSchema.omit({ store_id: true })).min(1).max(50),
});
