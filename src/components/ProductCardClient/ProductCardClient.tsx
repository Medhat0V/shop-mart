"use client";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import MyStarIcon from "@/components/myStarIcon/myStarIcon";
import Link from "next/link";
import AddToCardBTN from "@/components/addToCardBTN/addToCardBTN";
import WishListButton from "@/components/wishlist/WishListButton";
import React, { useState, useContext } from "react";
import { ProductI } from "@/interfaces";
import { WishlistContext } from "@/components/context/WishListContext";

interface ProductCardClientProps {
  product: ProductI;
}

export default function ProductCardClient({ product }: ProductCardClientProps) {
  // 1. استدعاء الكونتكس
  const wishlistCtx = useContext(WishlistContext);
  const [loading, setLoading] = useState(false);

  if (!wishlistCtx) return null; // حماية لو الكونتكس مش موجود

  const { addToWishlist, removeFromWishlist, checkIsInWishlist } = wishlistCtx;

  // 2. التحقق هل المنتج مضاف
  const isInWishlist = checkIsInWishlist(product._id!);

  // 3. دالة التعامل مع النقر
  const handleWishlistToggle = async () => {
    setLoading(true);
    if (isInWishlist) {
      await removeFromWishlist(product._id!);
    } else {
      await addToWishlist(product._id!);
    }
    setLoading(false);
  };

  return (
    <Card className="hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="p-4">
        <Link href={"/products/" + product._id}>
          <div className="relative w-full h-[300px] mb-2">
             <Image
              src={product.imageCover!}
              className="object-contain"
              alt={product.title!}
              fill
            />
          </div>
          <CardDescription className="text-purple-600 font-medium">
            {product.brand?.name}
          </CardDescription>
          <CardTitle className="font-bold text-lg line-clamp-1">
            {product.title?.split(" ").slice(0, 2).join(" ")}
          </CardTitle>
        </Link>
        <CardDescription className="text-[13px] text-gray-400">
          {product.category?.name}
        </CardDescription>
      </CardHeader>

      <CardContent className="px-4 pb-2">
        <div className="flex justify-between items-center mb-2">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((_, i) => (
               <MyStarIcon key={i} />
            ))}
          </div>
          <span className="text-sm text-gray-500">
            {product.ratingsAverage} ({product.ratingsQuantity})
          </span>
        </div>
        <p className="text-lg">
          Price: <span className="font-bold text-black">{product.price} EGP</span>
        </p>
      </CardContent>

      <CardFooter className="pb-3 gap-2 flex">
        <div className="grow">
            <AddToCardBTN productID={product._id!}/>
        </div>
        
        {/* زر الويش ليست المربوط بالمنطق */}
        <WishListButton 
            isInWishlist={isInWishlist}
            isLoading={loading} 
            onClick={handleWishlistToggle}
        />
      </CardFooter>
    </Card>
  );
}