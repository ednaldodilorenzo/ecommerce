import { env } from "../../config/env";
import { redirect, type LoaderFunctionArgs } from "react-router";
import { getAuthSnapshot, initializeAuth, getAccessToken } from "./authSession";
export function safeReturnTo(value: string | null, fallback = "/checkout") {
  if (
    !value ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.includes("\\")
  )
    return fallback;
  try {
    const parsed = new URL(value, "https://local.invalid");
    if (
      parsed.origin !== "https://local.invalid" ||
      parsed.pathname === "/login"
    )
      return fallback;
    return parsed.pathname + parsed.search + parsed.hash;
  } catch {
    return fallback;
  }
}
export async function requireAuth(request: Request) {
  await initializeAuth();
  if (env.authMode === "keycloak" && getAuthSnapshot().user) {
    try {
      await getAccessToken();
    } catch {
      /* Route below returns the visitor to login. */
    }
  }
  const user = getAuthSnapshot().user;
  if (!user) {
    const url = new URL(request.url);
    const target = safeReturnTo(url.pathname + url.search);
    throw redirect("/login?redirectTo=" + encodeURIComponent(target));
  }
  return user;
}
export async function privateLoader({ request }: LoaderFunctionArgs) {
  return { user: await requireAuth(request) };
}
export async function loginLoader({ request }: LoaderFunctionArgs) {
  await initializeAuth();
  const redirectTo = safeReturnTo(
    new URL(request.url).searchParams.get("redirectTo"),
    "/search-filters",
  );
  if (getAuthSnapshot().user) throw redirect(redirectTo);
  return { redirectTo };
}
