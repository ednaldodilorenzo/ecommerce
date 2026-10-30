import type { LoaderFunctionArgs } from "react-router";
import type { Product } from "../types";
import { getProducts } from "../services/catalog";
export type CatalogLoaderData = { products: Product[] };
export async function catalogLoader({
  request,
}: LoaderFunctionArgs): Promise<CatalogLoaderData> {
  return { products: await getProducts(request.signal) };
}
