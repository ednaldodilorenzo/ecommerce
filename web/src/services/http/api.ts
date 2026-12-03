import axios, { type CreateAxiosDefaults } from "axios";
import { env } from "../../config/env";
import { toApiError } from "./normalizeApiError";
declare module "axios" {
  interface AxiosRequestConfig {
    requireAuth?: boolean;
  }
}
export function createApiClient(config: CreateAxiosDefaults = {}) {
  const client = axios.create({
    baseURL: env.apiBaseUrl || "/api",
    timeout: 15000,
    headers: { Accept: "application/json" },
    ...config,
  });
  client.interceptors.request.use(async (config) => {
    if (config.requireAuth) {
      const { getAccessToken } =
        await import("../../features/auth/authSession");
      config.headers.set("Authorization", "Bearer " + (await getAccessToken()));
    }
    return config;
  });
  client.interceptors.response.use(
    (response) => response,
    async (error: unknown) => {
      if (
        axios.isAxiosError(error) &&
        error.response?.status === 401 &&
        error.config?.requireAuth
      ) {
        const { expireSession } =
          await import("../../features/auth/authSession");
        expireSession();
      }
      return Promise.reject(axios.isCancel(error) ? error : toApiError(error));
    },
  );
  return client;
}
export const api = createApiClient();
