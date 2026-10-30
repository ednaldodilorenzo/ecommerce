import { z } from "zod";
export const nameSchema = z
  .string({ error: "Enter your full name (2–100 characters)." })
  .trim()
  .min(2, "Enter your full name (2–100 characters).")
  .max(100, "Enter your full name (2–100 characters).");
export const emailSchema = z
  .string({ error: "Enter a valid email address." })
  .trim()
  .max(254, "Enter a valid email address.")
  .pipe(z.email("Enter a valid email address."));
export const phoneSchema = z
  .string({ error: "Enter a valid phone number." })
  .trim()
  .max(30, "Use up to 30 characters.");
