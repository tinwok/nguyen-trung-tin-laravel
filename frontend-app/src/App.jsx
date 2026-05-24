import "./App.css";
import ProductIndex from "./components/products/ProductIndex";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductIndex />}></Route>
      </Routes>
    </>
  );
}

export default App;
