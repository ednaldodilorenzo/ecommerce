import { describe, it, expect, vi } from "vitest";
import {
  AxiosError,
  AxiosHeaders,
  CanceledError,
  isCancel,
  type AxiosAdapter,
} from "axios";
import { createApiClient } from "./api";
import { ApiError } from "./ApiError";
const success: AxiosAdapter = async (config) => ({
  data: { ok: true },
  status: 200,
  statusText: "OK",
  headers: {},
  config,
});
describe("Axios client", () => {
  it("applies shared configuration and returns response data", async () => {
    const client = createApiClient({
      baseURL: "https://example.com/api",
      adapter: success,
    });
    const response = await client.get("/catalog/products");
    expect(response.data).toEqual({ ok: true });
    expect(response.config.baseURL).toBe("https://example.com/api");
    expect(response.config.timeout).toBe(15000);
    expect(response.config.headers.Accept).toBe("application/json");
  });
  it("maps HTTP failures to a safe API error without leaking response text", async () => {
    const client = createApiClient({
      adapter: async (config) => {
        throw new AxiosError(
          "unsafe backend details",
          "ERR_BAD_RESPONSE",
          config,
          undefined,
          {
            data: "private backend response",
            status: 503,
            statusText: "Unavailable",
            headers: new AxiosHeaders(),
            config,
          },
        );
      },
    });
    await expect(client.get("/catalog/products")).rejects.toMatchObject({
      name: "ApiError",
      status: 503,
      message: "The service is temporarily unavailable. Please try again.",
    });
  });
  it("distinguishes timeout from connection failures", async () => {
    const timeout = createApiClient({
      adapter: async () => {
        throw new AxiosError("timeout", "ECONNABORTED");
      },
    });
    await expect(timeout.get("/products")).rejects.toMatchObject({
      code: "ECONNABORTED",
      message: "The request timed out. Please try again.",
    });
    const offline = createApiClient({
      adapter: async () => {
        throw new AxiosError("offline", "ERR_NETWORK");
      },
    });
    await expect(offline.get("/products")).rejects.toBeInstanceOf(ApiError);
  });
  it("does not send pre-cancelled requests or turn cancellation into an API error", async () => {
    const adapter = vi.fn(success);
    const client = createApiClient({ adapter });
    const controller = new AbortController();
    controller.abort();
    const error = await client
      .get("/products", { signal: controller.signal })
      .catch((e) => e);
    expect(isCancel(error)).toBe(true);
    expect(adapter).not.toHaveBeenCalled();
  });
  it("preserves in-flight cancellation", async () => {
    let started!: () => void;
    const ready = new Promise<void>((resolve) => {
      started = resolve;
    });
    const client = createApiClient({
      adapter: (config) =>
        new Promise((_resolve, reject) => {
          config.signal?.addEventListener?.(
            "abort",
            () => reject(new CanceledError("cancelled", config)),
            { once: true },
          );
          started();
        }),
    });
    const controller = new AbortController();
    const request = client.get("/products", { signal: controller.signal });
    await ready;
    controller.abort();
    await expect(request).rejects.toBeInstanceOf(CanceledError);
  });
});
