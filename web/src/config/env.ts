export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL?.trim() || "/api",
  authMode: import.meta.env.VITE_AUTH_MODE || "demo",
  keycloakUrl: import.meta.env.VITE_KEYCLOAK_URL || "",
  keycloakRealm: import.meta.env.VITE_KEYCLOAK_REALM || "",
  keycloakClientId: import.meta.env.VITE_KEYCLOAK_CLIENT_ID || "",
  useDemoApi: import.meta.env.VITE_USE_DEMO_API !== "false",
} as const;
