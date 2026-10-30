import data from "./products.json";
import type { Product } from "../types";
// Demo-only hydration data for the browser-local cart.
export const products = data as Product[];
