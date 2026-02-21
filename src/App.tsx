import { Route, Routes } from "react-router-dom";
import "./App.css";
import Products from "./pages/products/Products";
import AddProduct from "./pages/products/AddProduct";
import Dashboard from "./pages/dashboard/Dashboard";
import { useAppSelector } from "./hooks/customReduxHooks";
import { Toaster } from "react-hot-toast";

export default function App() {
  //get cart from redux store
  const { cart } = useAppSelector((state) => state.cart);

  return (
    <div className="app text-3xl font-bold space-y-2">
      <Toaster
        containerStyle={{
          fontSize: "20px",
        }}
        position="top-center"
        reverseOrder={false}
      />
      <div className="bg-orange-300 p-5">
        <h2 className="text-bold text-center">Cart</h2>
        {cart.map((item) => (
          <div key={item.id} className="flex flex-col gap-2">
            <p>{item.id}</p>
            <p>{item.title}</p>
            <hr className="mb-4" />
          </div>
        ))}
      </div>
      <div className="bg-orange-300 p-5">
        <AddProduct />
      </div>
      <Routes>
        <Route path="/" element={<h1>Home</h1>} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/add" element={<AddProduct />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="*" element={<h1>Not Found</h1>} />
      </Routes>
    </div>
  );
}
