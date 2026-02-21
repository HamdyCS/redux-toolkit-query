import {
  createSlice
} from "@reduxjs/toolkit";

export interface ProductsState {
  productsLength: number;
}

const initialState: ProductsState = {
  productsLength: 0,
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
});

export const {} = productsSlice.actions;

export default productsSlice.reducer;
