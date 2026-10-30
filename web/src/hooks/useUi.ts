import { useContext } from "react";
import { UiContext } from "../context/UiContext";
export function useUi() {
  const value = useContext(UiContext);
  if (!value) throw new Error("useUi must be used within UiProvider");
  return value;
}
