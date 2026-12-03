import { z } from "zod";
export const nameSchema = z
  .string({ error: "Enter your full name (2–100 characters)." })
  .trim()
  .min(2, "Enter your full name (2–100 characters).")
  .max(100, "Enter your full name (2–100 characters).");
export const emailSchema = z
  .string({ error: "Informe um email válido." })
  .trim()
  .max(254, "Informe um email válido.")
  .pipe(z.email("Informe um email válido."));
export const cpfSchema = z
  .string({ error: "CPF inválido." })
  .trim()
  .max(11, "CPF inválido.")
  .regex(/^\d{11}$/, "CPF inválido.");
export const phoneSchema = z
  .string({ error: "Enter a valid phone number." })
  .trim()
  .max(30, "Use up to 30 characters.");
