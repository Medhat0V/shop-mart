"use client";
   
import Image from "next/image";
import React, { useContext, useState, useEffect } from "react";
import EmptyWishlist from "./EmptyWishList";
import RemoveFromWishlistBtn from "./RemoveFromWishlistBtn";
import AddToCardBTN from "../addToCardBTN/addToCardBTN";
import { WishlistContext } from "@/components/context/WishListContext";
import { getWishlistAPI } from "@/services/wishlistApi";

interface Props {
  wishListProducts: any;
}

export default function InnerWishList({ wishListProducts }: Props) {
  // الحالة المحلية لعرض المنتجات
  const [products, setProducts] = useState<any[]>(wishListProducts?.data || []);
  
  // استدعاء الكونتكس للحذف وتحديث العداد
  const wishlistCtx = useContext(WishlistContext);

  // تحديث القائمة لو الداتا الأصلية اتغيرت (أو لو الكونتكس اتحدث)
  useEffect(() => {
    if (wishListProducts?.data) {
        setProducts(wishListProducts.data);
    }
  }, [wishListProducts]);

  // دالة الحذف
  async function handleRemove(productId: string, setDeleting: (v: boolean) => void) {
    if (!wishlistCtx) return;
    
    setDeleting(true);
    // 1. نستخدم دالة الحذف من الكونتكس عشان تطلع التوست وتحدث العداد والقلوب
    await wishlistCtx.removeFromWishlist(productId);

    // 2. نحدث القائمة المعروضة محلياً (نعيد جلب البيانات للتأكد من القائمة الكاملة)
    try {
        const updatedRes = await getWishlistAPI();
        if(updatedRes?.data){
            setProducts(updatedRes.data);
        } else {
             // Fallback: نشيل العنصر من المصفوفة الحالية
            setProducts(prev => prev.filter(item => item._id !== productId));
        }
    } catch (error) {
        console.error(error);
    } finally {
        setDeleting(false);
    }
  }

  // التأكد من وجود منتجات
  const hasItems = products && products.length > 0;

  return (
    <main className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-10 py-8">
      {hasItems && (
        <header className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b pb-4">
          <h1 className="text-3xl font-bold text-gray-800">My Wishlist ❤️</h1>
          <span className="text-purple-600 font-semibold bg-purple-50 px-3 py-1 rounded-full">
            {products.length} {products.length === 1 ? "Item" : "Items"}
          </span>
        </header>
      )}

      {!hasItems ? (
        <EmptyWishlist />
      ) : (
        <ul className="space-y-4">
          {products.map((item: any) => (
            <li
              key={item._id}
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 rounded-xl bg-white p-4 shadow-sm transition hover:shadow-md border border-transparent hover:border-purple-100"
            >
              <div className="relative w-full sm:w-40 h-48 sm:h-40 rounded-lg overflow-hidden shrink-0 border bg-white">
                <Image
                  src={item.imageCover}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 200px"
                  className="object-contain p-2"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between py-2">
                <div>
                  <h2 className="text-xl font-bold text-gray-800 mb-1 line-clamp-1">
                    {item.title}
                  </h2>
                  <p className="text-sm text-gray-500 mb-2">{item.brand?.name}</p>
                  <p className="text-lg font-bold text-purple-700">{item.price} EGP</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 mt-4 sm:mt-0">
                   <div className="w-full sm:w-auto">
                      <AddToCardBTN productID={item._id} />
                   </div>
                  <RemoveFromWishlistBtn
                    id={item._id}
                    handleRemoveFromWishList={handleRemove}
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}