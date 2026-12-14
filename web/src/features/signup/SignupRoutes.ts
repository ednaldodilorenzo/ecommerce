import type { ActionFunctionArgs } from "react-router";
import { startRegistration } from "../auth/authService";
import { redirect } from "react-router";
import { signupSchema, type SignupValues } from "./SignupSchema";
import { FieldErrors, toFieldErrors } from "../../validation/toFieldErrors";

export type SignupActionResult = {
  ok: boolean;
  errors: FieldErrors<SignupValues>;
};

export async function signupAction({
  request,
}: Pick<ActionFunctionArgs, "request">): Promise<
  SignupActionResult | Response
> {
  const formData = await request.formData();
  const parsed = signupSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { ok: false, errors: toFieldErrors<SignupValues>(parsed.error) };
  }
  const { email } = parsed.data;
  await startRegistration(email);
  return redirect("/signup/verify?email=" + encodeURIComponent(email));
}
