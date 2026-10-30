import { z } from "zod";
import { nameSchema, emailSchema } from "../../validation/fields";
export const contactSchema = z.object({
  email: emailSchema,
  name: nameSchema,
  country: z.enum(["BR", "US", "PT"], { error: "Choose a supported country." }),
  size: z.enum(["S", "M", "L", "XL"], { error: "Choose a size." }),
  marketing: z.boolean({ error: "Choose a valid marketing preference." }),
});
export type ContactValues = z.infer<typeof contactSchema>;
// HTML FormData carries strings. Decode only explicit true/false values:
// z.coerce.boolean() would incorrectly interpret the string "false" as true.
export const contactSubmissionSchema = contactSchema.extend({
  marketing: z
    .enum(["true", "false"], { error: "Choose a valid marketing preference." })
    .default("false")
    .transform((value) => value === "true"),
});
