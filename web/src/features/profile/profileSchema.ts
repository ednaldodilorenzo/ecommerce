import { z } from "zod";
import { nameSchema, emailSchema, phoneSchema, cpfSchema } from "../../validation/fields";
export const profileSchema = z.object({
  name: nameSchema,
  email: emailSchema,  
  phone: phoneSchema.optional(),
  cpf: cpfSchema,
});
export type ProfileValues = z.infer<typeof profileSchema>;
