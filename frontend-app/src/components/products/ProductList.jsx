import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
function ProductList({ products }) {
  return (
    <section className="w-full ">
      <div className="grid grid-cols-4 gap-4 ">
        {products.map((product, index) => (
          <Card
            className="relative mx-auto w-full max-w-sm pt-0 h-full cursor-pointer"
            key={index}
          >
            <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
            <img
              src="https://avatar.vercel.sh/shadcn1"
              alt="Event cover"
              className="relative z-20 aspect-video w-full object-cover brightness-60 grayscale dark:brightness-40 hover:scale-105 duration-300 transition"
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
