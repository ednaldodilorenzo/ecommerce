import {z} from "zod";
import { emailSchema } from "../../validation/fields";

export const signupSchema = z.object({
  email: emailSchema,
});

export type SignupValues = z.infer<typeof signupSchema>;

