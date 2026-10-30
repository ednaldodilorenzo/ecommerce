import { z } from "zod";
import { nameSchema, emailSchema, phoneSchema } from "../../validation/fields";
export const profileSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  phone: phoneSchema,
});
export type ProfileValues = z.infer<typeof profileSchema>;
