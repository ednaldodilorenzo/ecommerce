import type { LoaderFunctionArgs } from "react-router";
import { requireAuth } from "../auth/guards";
export async function checkoutLoader({ request }: LoaderFunctionArgs) {
  return { user: await requireAuth(request) };
}
