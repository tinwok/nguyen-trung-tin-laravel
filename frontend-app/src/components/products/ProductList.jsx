import { Badge } from "@/components/ui/badge";
import { ArrowUpDownIcon, ArrowDown01Icon, ArrowUp01Icon } from "lucide-react";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { useEffect, useState } from "react";
import api from "@/api/AxiosApi";
function ProductList({ products, setProducts }) {
  const [sortOrder, setSortOrder] = useState(null);

  const navigate = useNavigate();
  const handleSort = () => {
    if (sortOrder === null) {
      setSortOrder("asc");
    } else if (sortOrder === "asc") {
      setSortOrder("desc");
    } else {
      setSortOrder(null);
    }
  };
  const fetchProducts = async () => {
    try {
      let url = "/products";

      if (sortOrder) {
        url += `?sort_by=name&sort_order=${sortOrder}`;
      }

      const res = await api.get(url);

      setProducts(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, [sortOrder]);
  return (
    <section className="w-full ">
      <Button
        className=" mb-5 cursor-pointer bg-white text-black"
        onClick={handleSort}
      >
        <span> Name</span>{" "}
        {sortOrder === "asc" && <ArrowUp01Icon></ArrowUp01Icon>}
        {sortOrder === "desc" && <ArrowDown01Icon></ArrowDown01Icon>}
        {sortOrder === null && <ArrowUpDownIcon></ArrowUpDownIcon>}
      </Button>

      <div className="grid grid-cols-4 gap-4 ">
        {products.map((product, index) => (
          <Card
            className="relative mx-auto w-full max-w-sm pt-0 h-full cursor-pointer hover:scale-105 hover:transition duration-300 hover:shadow-md"
            key={index}
            onClick={() => navigate(`/products/detail/${product.id}`)}
          >
            <div className="absolute inset-0 z-30 aspect-video " />
            <img
              src={`http://127.0.0.1:8000/storage/products/${product.image}`}
              alt="Event cover"
              className="relative z-20 aspect-video w-full object-cover   hover:scale-105 duration-300 transition"
            />
            <CardHeader className="h-full">
              <CardAction>
                {product.stock > 0 ? (
                  <Badge className="bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300">
                    Stock
                  </Badge>
                ) : (
                  <Badge className="bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300">
                    Out of Stock
                  </Badge>
                )}
              </CardAction>
              <CardTitle>{product.name}</CardTitle>
              <CardDescription>{product.description}</CardDescription>
            </CardHeader>
            <CardFooter>
              <div className=" flex w-full justify-between">
                <h1>Price: </h1>
                <span>{Number(product.price).toLocaleString("vi-VN")} đ</span>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}

export default ProductList;
