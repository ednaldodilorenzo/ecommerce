import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { readShoppingState } from "../cart/cartSlice";
const slice = createSlice({
  name: "wishlist",
  initialState: { ids: readShoppingState().wishlist },
  reducers: {
    toggle(state, { payload: id }: PayloadAction<string>) {
      state.ids = state.ids.includes(id)
        ? state.ids.filter((x) => x !== id)
        : [...state.ids, id];
    },
  },
});
export const wishlistActions = slice.actions;
export default slice.reducer;
