import { useSyncExternalStore } from "react";
import { subscribeAuth, getAuthSnapshot } from "./authSession";
export function useAuth() {
  return useSyncExternalStore(subscribeAuth, getAuthSnapshot, getAuthSnapshot);
}
