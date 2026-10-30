import type { Product } from "../types";
import demoCatalogUrl from "../data/products.json?url";
import { env } from "../config/env";
import { api } from "./http/api";
import { ApiError } from "./http/ApiError";

export function parseProducts(value: unknown): Product[] {
  if (!Array.isArray(value))
    throw new ApiError("The catalog returned an invalid response.");
  const isProduct = (item: unknown): item is Product => {
    if (!item || typeof item !== "object") return false;
    const p = item as Record<string, unknown>;
    return (
      typeof p.id === "string" &&
      !!p.id &&
      typeof p.name === "string" &&
      typeof p.category === "string" &&
      typeof p.price === "number" &&
      Number.isFinite(p.price) &&
      p.price >= 0 &&
      typeof p.color === "string" &&
      ["headphones", "bottle", "bag"].includes(String(p.kind)) &&
      (p.originalPrice === undefined ||
        (typeof p.originalPrice === "number" &&
          Number.isFinite(p.originalPrice) &&
          p.originalPrice >= 0)) &&
      (p.badge === undefined || typeof p.badge === "string")
    );
  };
  if (
    !value.every(isProduct) ||
    new Set(value.map((p) => p.id)).size !== value.length
  )
    throw new ApiError("The catalog returned an invalid response.");
  return value;
}
export async function getProducts(signal?: AbortSignal): Promise<Product[]> {
  // Demo JSON is a real HTTP asset, not an in-memory Axios adapter.
  // An empty baseURL prevents the API prefix from being added to its asset URL.
  const { data } = await api.get<unknown>(
    env.useDemoApi ? demoCatalogUrl : "/catalog/products",
    { signal, ...(env.useDemoApi ? { baseURL: "" } : {}) },
  );
  return parseProducts(data);
}
