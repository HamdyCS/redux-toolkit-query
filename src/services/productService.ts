import customAxios from "../axios/customAxios";
import type AddProductDto from "../dtos/AddProductDto";
import type ProductDto from "../dtos/ProductDto";

export default async function getAllProducts() {
  const data = await customAxios.get<ProductDto[]>("products");
  return data.data;
}

export async function getProductById(id: number) {
  const data: ProductDto[] = await getAllProducts();
  return data.find((product) => product.id === id);
}

export async function deleteProduct(id: number) {
  const data = await customAxios.delete(`products/${id}`);
  return data.data;
}

export async function addProduct(product: AddProductDto) {
  const data = await customAxios.post("products", product);
  return data.data;
}
