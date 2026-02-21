import { useFormik } from "formik";
import { Activity } from "react";
import * as Yup from "yup";
import type AddProductDto from "../../dtos/AddProductDto";
import {
  useAddNewProductMutation
} from "../../redux/api/productsApi";

//initial values
const initialValues: AddProductDto = {
  title: "",
  price: 0,
  description: "",
  category: "",
};

//validation schema
const validationSchema = Yup.object({
  title: Yup.string()
    .required("Title is required")
    .min(3, "Title must be at least 3 characters long"),

  price: Yup.number()
    .required("Price is required")
    .positive("Price must be greater than 0"),

  description: Yup.string()
    .required("Description is required")
    .min(3, "Description must be at least 3 characters long"),

  category: Yup.string()
    .required("Category is required")
    .min(3, "Category must be at least 3 characters long"),
});

export default function AddProduct() {
  const [addNewProduct, { isLoading, isError, isSuccess, error }] =
    useAddNewProductMutation();

  //formik to handel form
  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: validationSchema,
    onSubmit: (values) => addNewProduct(values),
  });

  return (
    <div className="flex flex-col justify-center items-center p-5 gap-5">
      {isLoading && <div>Loading...</div>}
      {isError && (
        <div className="text-red-500">Error: {JSON.stringify(error)}</div>
      )}
      {isSuccess && (
        <div className="text-blue-500">Product added successfully</div>
      )}

      <Activity mode={isLoading ? "hidden" : "visible"}>
        <form
          onSubmit={formik.handleSubmit}
          className="flex flex-col gap-5 w-1/2 items-center"
        >
          <input
            type="text"
            name="title"
            placeholder="Title"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.title}
            className="p-2 bg-white border rounded"
          />
          {formik.errors.title && formik.touched.title && (
            <div className="text-red-500 my-2">{formik.errors.title}</div>
          )}
          <input
            type="number"
            name="price"
            placeholder="Price"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.price}
            className="p-2 bg-white border rounded"
          />
          {formik.errors.price && formik.touched.price && (
            <div className="text-red-500 my-2">{formik.errors.price}</div>
          )}
          <input
            type="text"
            name="description"
            placeholder="Description"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.description}
            className="p-2 bg-white border rounded"
          />
          {formik.errors.description && formik.touched.description && (
            <div className="text-red-500 my-2">{formik.errors.description}</div>
          )}
          <input
            type="text"
            name="category"
            placeholder="Category"
            onChange={formik.handleChange}
            value={formik.values.category}
            className="p-2 bg-white border rounded"
            onBlur={formik.handleBlur}
          />
          {formik.errors.category && formik.touched.category && (
            <div className="text-red-500 my-2 ">{formik.errors.category}</div>
          )}
          <button
            type="submit"
            className="p-2 bg-blue-500 text-white border rounded cursor-pointer"
          >
            Add Product
          </button>
        </form>
      </Activity>
    </div>
  );
}
