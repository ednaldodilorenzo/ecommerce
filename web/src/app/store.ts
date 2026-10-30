import {
  configureStore,
  createListenerMiddleware,
  isAnyOf,
} from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import cart, { cartActions, STORAGE_KEY } from "../features/cart/cartSlice";
import wishlist, { wishlistActions } from "../features/wishlist/wishlistSlice";
const persistence = createListenerMiddleware();
export const store = configureStore({
  reducer: { cart, wishlist },
  middleware: (getDefault) => getDefault().prepend(persistence.middleware),
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
persistence.startListening({
  matcher: isAnyOf(
    cartActions.add,
    cartActions.setQuantity,
    cartActions.remove,
    cartActions.clear,
    wishlistActions.toggle,
  ),
  effect: (_, api) => {
    const state = api.getState() as RootState;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          version: 2,
          cart: state.cart.items.map((i) => ({ id: i.product.id, qty: i.qty })),
          wishlist: state.wishlist.ids,
        }),
      );
    } catch {
      /* Shopping still works when browser storage is blocked. */
    }
  },
});
export const selectCartCount = (state: RootState) =>
  state.cart.items.reduce((n, i) => n + i.qty, 0);
export const selectCartSubtotal = (state: RootState) =>
  state.cart.items.reduce((n, i) => n + i.product.price * i.qty, 0);
