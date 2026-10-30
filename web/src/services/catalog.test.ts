import { afterEach, describe, it, expect, vi } from "vitest";
import { getProducts, parseProducts } from "./catalog";
import { api } from "./http/api";
import { ApiError } from "./http/ApiError";
import { products } from "../data/demoProducts";
describe("catalog service", () => {
  afterEach(() => vi.restoreAllMocks());
  it("forwards the route AbortSignal to Axios and reads its response", async () => {
    const get = vi.spyOn(api, "get").mockResolvedValue({ data: products });
    const controller = new AbortController();
    expect(await getProducts(controller.signal)).toEqual(products);
    expect(get).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({ signal: controller.signal, baseURL: "" }),
    );
  });
  it("rejects HTML fallback pages and malformed catalog records", () => {
    for (const payload of [
      "<!doctype html>",
      {},
      [{ ...products[0], price: -1 }],
      [{ ...products[0], kind: "unsupported" }],
      [products[0], products[0]],
    ]) {
      expect(() => parseProducts(payload)).toThrow(ApiError);
    }
  });
  it("allows an empty catalog", () => expect(parseProducts([])).toEqual([]));
});
