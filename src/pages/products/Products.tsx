import { useEffect, useState } from "react";
import type ProductDto from "../../dtos/ProductDto";
import { useAppDispatch } from "../../hooks/customReduxHooks";
import { useGetProductsQuery } from "../../redux/api/productsApi";
import { addToCart } from "../../redux/slices/cartSlice";

export default function Products() {
  const {
    data: products,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetProductsQuery();

  const [counter, setCounter] = useState(0);
  const dispatch = useAppDispatch();

  //refetch products
  useEffect(() => {
    refetch();
  }, [counter]);

  //handles
  async function handleDelete(id: number) {
    console.log(id);
  }

  function handelAddToCart(product: ProductDto) {
    dispatch(addToCart(product));
  }

  return (
    <div className="text-3xl font-bold underline text-blue-500">
      {isFetching && <div>Loading...</div>}
      {isError && <div>Error: {JSON.stringify(error)}</div>}
      {!isFetching &&
        products &&
        products.map((product) => (
          <div
            className="border border-gray-200 p-4 space-x-1"
            key={product.id}
          >
            <div className="text-2xl">{product.title}</div>
            <div className="text-xl">{product.price}</div>
            <div className="text-xl">{product.description}</div>
            <div className="text-xl">{product.category}</div>
            <button
              className="bg-red-500 text-white px-4 py-2 rounded cursor-pointer mt-4"
              onClick={() => handleDelete(product.id)}
            >
              Delete
            </button>
            <button
              className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer mt-4"
              onClick={() => handelAddToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      <div className="flex mt-4 justify-center">
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer"
          onClick={() => {
            setCounter((prev) => prev + 1);
          }}
        >
          Refresh
        </button>
      </div>
    </div>
  );
}
