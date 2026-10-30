import { createContext } from "react";
import type { Product } from "../types";
export type UiContextValue = {
  drawer: boolean;
  toast: string;
  openCart: () => void;
  closeCart: () => void;
  notify: (message: string) => void;
  copy: (text: string) => Promise<void>;
  add: (product: Product) => void;
};
export const UiContext = createContext<UiContextValue | null>(null);
