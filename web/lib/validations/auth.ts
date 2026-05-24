import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const signupSchema = z.object({
  full_name: z.string().min(2, "Name is required"),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(["shopper", "store_owner"]),
});

export const phoneSchema = z.object({
  phone: z.string().min(10, "Enter a valid phone number"),
});

export type LoginForm = z.infer<typeof loginSchema>;
export type SignupForm = z.infer<typeof signupSchema>;
