import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type ProductDto from "../../dtos/ProductDto";
import type AddProductDto from "../../dtos/AddProductDto";

export const productsApi = createApi({
  //name of reducer in store
  reducerPath: "productsApi",

  //base url for all requests like axios.create({baseURL: "http://localhost:4000"})
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:4000",
  }),

  tagTypes: ["products"],

  endpoints: (builder) => ({
    // ProductDto[]: نوع الداتا اللي راجعه
    //void نوع البراميتر اللي هياخده
    getProducts: builder.query<ProductDto[], void>({
      query: () => "products",
      providesTags: ["products"],
    }),

    //ProductDto: نوع الداتا اللي راجعه
    //AddProductDto: نوع البراميتر اللي هياخده
    addNewProduct: builder.mutation<ProductDto, AddProductDto>({
      query: (product) => ({
        url: "products",
        method: "POST",
        body: product,
      }),

      //when this mutation is called, it will invalidate the "products" tag
      //which means that the getProducts query will be refetched (call api again)
      invalidatesTags: ["products"],
    }),
  }),
});

export const { useGetProductsQuery, useAddNewProductMutation } = productsApi;
