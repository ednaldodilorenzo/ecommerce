import { profileSchema, type ProfileValues } from "./profileSchema";
import {
  toFieldErrors,
  type FieldErrors,
} from "../../validation/toFieldErrors";
import type { LoaderFunctionArgs, ActionFunctionArgs } from "react-router";
import { requireAuth } from "../auth/guards";
//import { getProfile, saveProfile } from "./profileService";
import { customerService } from "../../services";
export type ProfileActionResult = {
  ok: boolean;
  errors: FieldErrors<ProfileValues>;
};
export async function profileLoader({ request }: LoaderFunctionArgs) {
  await requireAuth(request);
  return customerService.getMyProfile(request.signal);
}
export async function profileAction({
  request,
}: Pick<ActionFunctionArgs, "request">): Promise<ProfileActionResult> {
  await requireAuth(request);
  const parsed = profileSchema.safeParse(
    Object.fromEntries(await request.formData()),
  );
  if (!parsed.success)
    return { ok: false, errors: toFieldErrors<ProfileValues>(parsed.error) };
  await customerService.saveMyProfile(parsed.data, request.signal);
  return { ok: true, errors: {} };
}
