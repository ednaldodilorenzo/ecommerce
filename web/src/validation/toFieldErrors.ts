import type { ZodError } from "zod";
export type FieldErrors<T> = Partial<Record<Extract<keyof T, string>, string>>;
// Forms currently use flat fields. Keep the first issue for each field.
export function toFieldErrors<T>(error: ZodError): FieldErrors<T> {
  const errors: FieldErrors<T> = {};
  for (const issue of error.issues) {
    const first = issue.path[0];
    if (typeof first !== "string") continue;
    const key = first as Extract<keyof T, string>;
    if (!errors[key]) errors[key] = issue.message;
  }
  return errors;
}
