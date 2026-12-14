import type Keycloak from "keycloak-js";
import { env } from "../../config/env";
import type { AuthUser, AuthSnapshot } from "./types";
const DEMO_SESSION = "commerce-ui:demo-auth";
const demoUser: AuthUser = {
  id: "demo-customer",
  name: "Alex Morgan",
  email: "alex@example.com",
};
let snapshot: AuthSnapshot = { user: null };
let keycloak: Keycloak | undefined;
let initialization: Promise<void> | undefined;
const listeners = new Set<() => void>();
function publish(user: AuthUser | null) {
  snapshot = { user };
  listeners.forEach((listener) => listener());
}
export const subscribeAuth = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};
export const getAuthSnapshot = () => snapshot;
export function expireSession() {
  keycloak?.clearToken();
  publish(null);
  try {
    sessionStorage.removeItem(DEMO_SESSION);
  } catch {}
}
export function initializeAuth(): Promise<void> {
  if (initialization) return initialization;
  initialization = (async () => {
    if (env.authMode === "demo") {
      try {
        if (sessionStorage.getItem(DEMO_SESSION) === "active")
          publish({ ...demoUser });
      } catch {}
      return;
    }
    if (env.authMode !== "keycloak")
      throw new Error("Invalid VITE_AUTH_MODE. Use demo or keycloak.");
    if (!env.keycloakUrl || !env.keycloakRealm || !env.keycloakClientId)
      throw new Error("Configure the Keycloak URL, realm and client ID.");
    const { default: Keycloak } = await import("keycloak-js");
    keycloak = new Keycloak({
      url: env.keycloakUrl,
      realm: env.keycloakRealm,
      clientId: env.keycloakClientId,
    });
    const sync = () => {
      const claims = keycloak?.tokenParsed;
      publish(
        keycloak?.authenticated && claims
          ? {
              id: claims.sub || "",
              name: claims.name || claims.preferred_username || "Customer",
              email: claims.email || "",
            }
          : null,
      );
    };
    keycloak.onAuthSuccess = sync;
    keycloak.onAuthRefreshSuccess = sync;
    keycloak.onAuthLogout = () => publish(null);
    keycloak.onAuthRefreshError = () => publish(null);
    await keycloak.init({
      onLoad: "check-sso",
      pkceMethod: "S256",
      checkLoginIframe: false,
    });
    sync();
  })();
  return initialization;
}

export function signInDemo() {
  if (env.authMode !== "demo") throw new Error("Demo login is disabled.");
  try {
    sessionStorage.setItem(DEMO_SESSION, "active");
  } catch {}
  publish({ ...demoUser });
}

export async function signIn(redirectTo: string) {
  if (env.authMode === "demo") {
    signInDemo();
    return;
  }
  await initializeAuth();
  if (!keycloak) throw new Error("Authentication is unavailable.");
  await keycloak.login({
    redirectUri: new URL(redirectTo, window.location.origin).href,
  });
}

export async function signup(redirectTo: string = "/profile") {
  if (env.authMode === "demo") {
    signInDemo();
    return;
  }
  await initializeAuth();
  if (!keycloak) throw new Error("Authentication is unavailable.");
  await keycloak.register({
    redirectUri: new URL(redirectTo, window.location.origin).href,
  });
}

export async function signOut() {
  if (env.authMode === "keycloak" && keycloak) {
    publish(null);
    await keycloak.logout({
      redirectUri: window.location.origin + "/search-filters",
    });
  } else expireSession();
}
export async function getAccessToken(): Promise<string> {
  await initializeAuth();
  if (env.authMode !== "keycloak" || !keycloak?.authenticated)
    throw new Error("An authenticated Keycloak session is required.");
  try {
    await keycloak.updateToken(30);
    if (!keycloak.token) throw new Error("Missing access token");
    return keycloak.token;
  } catch (error) {
    expireSession();
    throw error;
  }
}
