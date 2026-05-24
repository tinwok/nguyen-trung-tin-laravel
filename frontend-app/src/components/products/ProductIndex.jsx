import { useEffect, useState } from "react";
import ProductController from "./ProductController";
import { Button } from "../ui/button";
import api from "@/api/AxiosApi";
import ProductList from "./ProductList";
function ProductIndex() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [show, setShow] = useState(false);
  const fetchProducts = async () => {
    const res = await api.get(`/products`);
    setProducts(res.data.data);
  };
  const fetchCategories = async () => {
    const res = await api.get(`/categories`);
    setCategories(res.data.data);
  };
  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  return (
    <section className="max-w-[1200px] mx-auto pt-10">
      <div className="flex justify-between align-center">
        <Button
          className="bg-green-400 mb-4 cursor-pointer hover:scale-105 duration-300 transition"
          onClick={() => setShow(!show)}
        >
          Add new +
        </Button>
        <h1 className="text-xl font-bold">These are new products</h1>
      </div>
      <div className="flex gap-10">
        {show && (
          <ProductController
            setShow={setShow}
            categories={categories}
            fetchProducts={fetchProducts}
          ></ProductController>
        )}
        <ProductList
          products={products}
          setProducts={setProducts}
          show={show}
        />
      </div>
    </section>
  );
}

export default ProductIndex;
