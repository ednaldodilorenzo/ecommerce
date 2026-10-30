import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "../../types";
import { products } from "../../data/demoProducts";

export type CartItem = { product: Product; qty: number };
export const STORAGE_KEY = "commerce-ui:shopping:v2";
export function readShoppingState(): { items: CartItem[]; wishlist: string[] } {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!raw || raw.version !== 2) return { items: [], wishlist: [] };
    const quantities = new Map<string, number>();
    if (Array.isArray(raw.cart))
      for (const entry of raw.cart) {
        if (
          entry &&
          typeof entry.id === "string" &&
          Number.isInteger(entry.qty) &&
          entry.qty >= 1 &&
          entry.qty <= 99
        )
          quantities.set(entry.id, entry.qty);
      }
    return {
      items: products
        .filter((p) => quantities.has(p.id))
        .map((product) => ({ product, qty: quantities.get(product.id)! })),
      wishlist: Array.isArray(raw.wishlist)
        ? products.filter((p) => raw.wishlist.includes(p.id)).map((p) => p.id)
        : [],
    };
  } catch {
    return { items: [], wishlist: [] };
  }
}
const initialState: { items: CartItem[] } = {
  items: readShoppingState().items,
};
const slice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    add(state, { payload: product }: PayloadAction<Product>) {
      const item = state.items.find((i) => i.product.id === product.id);
      if (item) item.qty = Math.min(99, item.qty + 1);
      else state.items.push({ product, qty: 1 });
    },
    setQuantity(
      state,
      { payload: { id, qty } }: PayloadAction<{ id: string; qty: number }>,
    ) {
      const item = state.items.find((i) => i.product.id === id);
      if (item && Number.isInteger(qty))
        item.qty = Math.max(1, Math.min(99, qty));
    },
    remove(state, { payload: id }: PayloadAction<string>) {
      state.items = state.items.filter((i) => i.product.id !== id);
    },
    clear(state) {
      state.items = [];
    },
  },
});
export const cartActions = slice.actions;
export default slice.reducer;
