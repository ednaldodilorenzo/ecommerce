import { contactSubmissionSchema, type ContactValues } from "./contactSchema";
import {
  toFieldErrors,
  type FieldErrors,
} from "../../validation/toFieldErrors";
export type { ContactValues } from "./contactSchema";
export type ContactResult = { ok: boolean; errors: FieldErrors<ContactValues> };
// Client-side Data Mode action: validates the same schema independently of RHF.
// No contact data is persisted, logged, or sent to an external service.
export async function contactAction({
  request,
}: {
  request: Request;
}): Promise<ContactResult> {
  const parsed = contactSubmissionSchema.safeParse(
    Object.fromEntries(await request.formData()),
  );
  if (!parsed.success)
    return { ok: false, errors: toFieldErrors<ContactValues>(parsed.error) };
  return { ok: true, errors: {} };
}
