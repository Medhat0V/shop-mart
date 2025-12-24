"use client";
  
import React, { useEffect, useState, useContext } from "react";
import InnerWishList from "@/components/wishlist/InnerWishList";
import Loading from "@/app/loading";
import { getWishlistAPI } from "@/services/wishlistApi";
import { WishlistContext } from "@/components/context/WishListContext";

export default function Page() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  // بنستخدم الكونتكس عشان نحدثه لو دخلنا الصفحة
  const wishlistCtx = useContext(WishlistContext);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await getWishlistAPI();
        setData(res);
        // تحديث الكونتكس بالمرة عشان نضمن تزامن البيانات
        if(wishlistCtx && res) {
             wishlistCtx.refreshWishlist();
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) return <Loading />;

  return <InnerWishList wishListProducts={data} />;
}