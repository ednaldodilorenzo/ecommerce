import { afterEach, describe, expect, it, vi } from "vitest";
import reducer, {
  cartActions,
  readShoppingState,
  STORAGE_KEY,
} from "./cartSlice";
import { products } from "../../data/demoProducts";
import wishlist, { wishlistActions } from "../wishlist/wishlistSlice";
describe("shopping state", () => {
  afterEach(() => vi.unstubAllGlobals());
  it("merges repeated additions, enforces quantity limits and removes items", () => {
    let state = reducer({ items: [] }, cartActions.add(products[0]));
    state = reducer(state, cartActions.add(products[0]));
    expect(state.items).toHaveLength(1);
    expect(state.items[0].qty).toBe(2);
    state = reducer(state, cartActions.setQuantity({ id: "1", qty: 120 }));
    expect(state.items[0].qty).toBe(99);
    state = reducer(state, cartActions.setQuantity({ id: "1", qty: -10 }));
    expect(state.items[0].qty).toBe(1);
    state = reducer(state, cartActions.setQuantity({ id: "1", qty: NaN }));
    expect(state.items[0].qty).toBe(1);
    expect(reducer(state, cartActions.remove("1")).items).toEqual([]);
  });
  it("hydrates only valid quantities and known catalog ids, using current catalog prices", () => {
    vi.stubGlobal("localStorage", {
      getItem: (key: string) =>
        key === STORAGE_KEY
          ? JSON.stringify({
              version: 2,
              cart: [
                { id: "1", qty: 3, price: 0 },
                { id: "2", qty: -1 },
                { id: "unknown", qty: 1 },
              ],
              wishlist: ["1", "1", "unknown"],
            })
          : null,
    });
    const state = readShoppingState();
    expect(state.items).toEqual([{ product: products[0], qty: 3 }]);
    expect(state.wishlist).toEqual(["1"]);
  });
  it("recovers from corrupt or blocked storage", () => {
    vi.stubGlobal("localStorage", { getItem: () => "{invalid" });
    expect(readShoppingState()).toEqual({ items: [], wishlist: [] });
    vi.stubGlobal("localStorage", {
      getItem: () => {
        throw Error("blocked");
      },
    });
    expect(readShoppingState()).toEqual({ items: [], wishlist: [] });
  });
  it("shares and toggles wishlist ids without duplicates", () => {
    const saved = wishlist({ ids: [] }, wishlistActions.toggle("1"));
    expect(saved.ids).toEqual(["1"]);
    expect(wishlist(saved, wishlistActions.toggle("1")).ids).toEqual([]);
  });
});
