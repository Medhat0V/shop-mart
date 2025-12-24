import { ProductI } from "@/interfaces";
import { Params } from "next/dist/server/request/params";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import MyStarIcon from "@/components/myStarIcon/myStarIcon";
import ProductSlider from "@/components/productSlider/productSlider";
import AddToCardBTN from "@/components/addToCardBTN/addToCardBTN";

// 👇 استيراد المكون الجديد
import ToggleWishlist from "@/components/wishlist/ToggleWishlist"; 

export default async function ProductDetails({ params }: { params: Params }) {
  const { productID } = await params;

  const res = await fetch(
    "https://ecommerce.routemisr.com/api/v1/products/" + productID
  );
  const { data: product }: { data: ProductI } = await res.json();

  return (
    <>
      <div className="py-10 my-10">
        <Card className="grid md:grid-cols-2 items-center w-3/4 mx-auto my-10">
          <div className="p-3">
             <ProductSlider product={product}/>
          </div>
          <div>
            <CardHeader>
              <CardDescription>{product?.brand!.name}</CardDescription>
              <CardTitle>{product?.title}</CardTitle>
              <CardDescription>{product?.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <CardDescription className="pb-3">
                {product?.category!.name}
              </CardDescription>
              <div className="flex">
                <MyStarIcon />
                <MyStarIcon />
                <MyStarIcon />
                <MyStarIcon />
                <MyStarIcon />
                <p className="pl-2">({product?.ratingsQuantity})</p>
              </div>
              <div className="mt-3">
                <p className="font-bold">{product?.price} EGP</p>
                <p>
                  <span className="font-semibold">Quantity:</span>{" "}
                  {product?.quantity} PCS in stock
                </p>
              </div>
            </CardContent>
            
            <CardFooter className="gap-2 mt-3 flex items-center">
             {/* زر الإضافة للسلة */}
             <div className="grow">
                 <AddToCardBTN productID={product?._id!}/>
             </div>
             
             {/* 👇 هنا وضعنا زر الويش ليست الجديد */}
             <div className="border rounded-full">
                <ToggleWishlist productId={product?._id!} />
             </div>

            </CardFooter>
          </div>
        </Card>
      </div>
    </>
  );
}