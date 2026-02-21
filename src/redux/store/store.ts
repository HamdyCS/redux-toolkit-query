import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../slices/cartSlice";
import productsReducer from "../slices/productsSlice";
import { productsApi } from "../api/productsApi";
//global store (have all the shared state(reducers))
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productsReducer,
    [productsApi.reducerPath]: productsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat([productsApi.middleware]),
});

//store.getState بترجع كل الستيت

export type RootState = ReturnType<typeof store.getState>; //بتجيب نوع التايب اللي الفانكشن بترجعه
//Rootstate = {
// cart: CartState
//}

//نوع الفانكشن اللي بترجع الاكشنز
//AppDispatch = {
// dispatch: (action: Action) => void
//}
export type AppDispatch = typeof store.dispatch;
