import { useEffect, useState } from "react";
import ProductController from "./ProductController";
import { Button } from "../ui/button";
import api from "@/api/AxiosApi";
import ProductList from "./ProductList";
function ProductIndex() {
  const [products, setProducts] = useState([]);
  const [show, setShow] = useState(false);
  const fetchProducts = async () => {
    const res = await api.get(`/products`);
    setProducts(res.data.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <section className="max-w-[1200px] mx-auto pt-10">
      <div className="flex justify-between align-center">
        <Button
          className="bg-green-600 mb-4 cursor-pointer hover:scale-105 duration-300 transition"
          onClick={() => setShow(!show)}
        >
          {!show ? " Add new +" : "Back"}
        </Button>
        <h1 className="text-xl font-bold">These are new products</h1>
      </div>
      <div className="flex gap-10">
        {show && (
          <ProductController
            setShow={setShow}
            fetchProducts={fetchProducts}
          ></ProductController>
        )}
        <ProductList
          products={products}
          setProducts={setProducts}
          fetchProducts={fetchProducts}
          show={show}
        />
      </div>
    </section>
  );
}

export default ProductIndex;
