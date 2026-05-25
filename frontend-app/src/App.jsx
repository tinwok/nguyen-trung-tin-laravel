import "./App.css";
import ProductIndex from "./components/products/ProductIndex";
import ProductDetail from "./components/products/ProductDetail";
import { Routes, Route } from "react-router-dom";
import { Navigate } from "react-router-dom";
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="products" />} />
        <Route path="/products" element={<ProductIndex />}></Route>
        <Route path="/products/detail/:id" element={<ProductDetail />}></Route>
      </Routes>
    </>
  );
}

export default App;
