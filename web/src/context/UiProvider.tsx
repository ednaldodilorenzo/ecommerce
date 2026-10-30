import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { UiContext } from "./UiContext";
import { useAppDispatch } from "../app/store";
import { cartActions } from "../features/cart/cartSlice";
import type { Product } from "../types";
export function UiProvider({ children }: { children: ReactNode }) {
  const [drawer, setDrawer] = useState(false);
  const [toast, setToast] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dispatch = useAppDispatch();
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const notify = useCallback((message: string) => {
    if (timer.current) clearTimeout(timer.current);
    setToast(message);
    timer.current = setTimeout(() => setToast(""), 2800);
  }, []);
  const openCart = useCallback(() => setDrawer(true), []);
  const closeCart = useCallback(() => setDrawer(false), []);
  const copy = useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text);
        notify("Copied to clipboard");
      } catch {
        notify("Clipboard unavailable. Select and copy the text.");
      }
    },
    [notify],
  );
  const add = useCallback(
    (product: Product) => {
      dispatch(cartActions.add(product));
      notify("Added to your shopping bag");
    },
    [dispatch, notify],
  );
  return (
    <UiContext.Provider
      value={{ drawer, toast, openCart, closeCart, notify, copy, add }}
    >
      {children}
    </UiContext.Provider>
  );
}
