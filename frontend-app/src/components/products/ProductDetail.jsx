import api from "@/api/AxiosApi";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "../ui/button";
import { ArrowLeftIcon, PencilLineIcon, TrashIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import ProductController from "./ProductController";
function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [show, setShow] = useState(false);
  const [isEdit, setIsEdit] = useState(false);

  const navigate = useNavigate();
  const fetchDetail = async () => {
    try {
      const res = await api.get(`/products/${id}`);
      setProduct(res.data.data);
    } catch (error) {
      console.log(error.response?.message);
    }
  };
  useEffect(() => {
    fetchDetail();
  }, [id]);

  const handleDelete = async () => {
    try {
      const res = await api.delete(`/products/${product.id}`);
      navigate(-1);
    } catch (error) {
      console.log(error.response?.error);
      console.log(error);
    }
  };
  if (!product) return <p>Loading...</p>;
  return (
    <div className="max-w-[1200px] mx-auto mt-5 ">
      <Button
        onClick={() => navigate(-1)}
        className=" mb-4 cursor-pointer hover:scale-105 duration-300 transition"
      >
        <ArrowLeftIcon /> Back
      </Button>
      <Button
        className=" bg-yellow-600 mb-4 cursor-pointer hover:scale-105 duration-300 transition"
        onClick={() => {
          setShow((prev) => !prev);
          setIsEdit((prev) => !prev);
        }}
      >
        <PencilLineIcon /> Edit
      </Button>

      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button
            variant="outline"
            className=" bg-red-600 mb-4 cursor-pointer hover:scale-105 duration-300 transition text-white hover:bg-red-500 hover:text-white"
          >
            <TrashIcon />
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete your
              account from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="cursor-pointer">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              className="cursor-pointer bg-red-500 hover:bg-red-600"
              onClick={handleDelete}
            >
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {show && (
          <ProductController
            isEdit={isEdit}
            product={product}
            setIsEdit={setIsEdit}
          />
        )}
        <Card
          className="relative w-full overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition"
          key={product?.id}
        >
          <div className="relative aspect-[4/3] overflow-hidden">
            <img
              src={`http://127.0.0.1:8000/storage/products/${product?.image}`}
              alt="product"
              className="w-full h-full object-cover hover:scale-105 transition duration-300"
            />

            <div className="absolute top-3 left-3">
              {product?.stock > 0 ? (
                <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-700">
                  In stock
                </span>
              ) : (
                <span className="px-3 py-1 text-xs rounded-full bg-red-100 text-red-700">
                  Out of stock
                </span>
              )}
            </div>
          </div>

          <CardHeader>
            <CardTitle className="text-xl font-semibold">
              {product?.name}
            </CardTitle>
          </CardHeader>

          <CardFooter>
            <div className="flex justify-between w-full text-sm">
              <span className="text-gray-500">Price</span>
              <span className="font-bold text-lg text-blue-600">
                {Number(product?.price).toLocaleString("vi-VN")} đ
              </span>
            </div>
          </CardFooter>
        </Card>
        <div className="space-y-3">
          <h1 className="text-2xl font-bold text-gray-800">Product Details</h1>

          <p className="text-gray-600 leading-relaxed bg-gray-50 p-4 rounded-xl border">
            {product?.description || "No description available."}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
