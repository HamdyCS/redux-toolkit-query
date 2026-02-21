import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type ProductDto from "../../dtos/ProductDto";
import toast from "react-hot-toast";

export interface CartState {
  cart: ProductDto[];
}
const initialState: CartState = {
  cart: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<ProductDto>) => {
      state.cart.push(action.payload);
      toast.success("Product added to cart successfully");
    },
  },
});

export const { addToCart } = cartSlice.actions;

export default cartSlice.reducer;
