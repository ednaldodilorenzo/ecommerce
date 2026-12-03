import { profileSchema, type ProfileValues } from "./profileSchema";
import { env } from "../../config/env";
import { api } from "../../services/http/api";
import { ApiError } from "../../services/http/ApiError";
import { getAuthSnapshot, subscribeAuth } from "../auth/authSession";

export type CustomerProfile = ProfileValues;
let demoProfile: CustomerProfile | null = null;
subscribeAuth(() => {
  if (!getAuthSnapshot().user) demoProfile = null;
});
export function clearDemoProfile() {
  demoProfile = null;
}
function parseProfile(value: unknown): CustomerProfile {
  const parsed = profileSchema.safeParse(value);
  if (!parsed.success) throw new ApiError("Invalid profile response.");
  return parsed.data;
}
export async function getProfile(
  signal: AbortSignal,
): Promise<CustomerProfile> {
  const user = getAuthSnapshot().user;
  if (!user) throw new ApiError("Please sign in to continue.", 401);
  if (env.authMode === "demo")
    return demoProfile ?? { name: user.name, email: user.email, cpf: "", phone: "" };
  try {
    const { data } = await api.get<CustomerProfile>("/customer/v1/customer/me", {
      signal,
      requireAuth: true,
    });
    return parseProfile(data);
  } catch (error: ApiError | unknown) {    
    if (error instanceof ApiError) {
      if (error.status === 404) {
        return { name: user.name, email: user.email, cpf: "", phone: "" };
      }
    };
    throw new ApiError("Failed to fetch profile.", 500);
  }  
}
export async function saveProfile(
  values: CustomerProfile,
  signal: AbortSignal,
): Promise<CustomerProfile> {
  if (!getAuthSnapshot().user)
    throw new ApiError("Please sign in to continue.", 401);
  if (env.authMode === "demo") {
    demoProfile = { ...values };
    return demoProfile;
  }
  const { data } = await api.post<unknown>("/customer/v1/customer/register", values, {
    signal,
    requireAuth: true,
  });
  return parseProfile(data);
}
