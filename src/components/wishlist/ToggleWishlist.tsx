"use client";

import React, { useContext, useState } from "react";
import { WishlistContext } from "@/components/context/WishListContext";
import WishListButton from "./WishListButton"; // الزر الـ UI اللي عملناه المرة اللي فاتت

export default function ToggleWishlist({ productId }: { productId: string }) {
  // 1. استدعاء الكونتكس
  const wishlistCtx = useContext(WishlistContext);
  const [loading, setLoading] = useState(false);

  if (!wishlistCtx) return null;

  const { addToWishlist, removeFromWishlist, checkIsInWishlist } = wishlistCtx;

  // 2. التحقق هل المنتج مضاف حالياً؟
  const isInWishlist = checkIsInWishlist(productId);

  // 3. دالة التعامل مع الضغط
  const handleToggle = async () => {
    setLoading(true);
    if (isInWishlist) {
      await removeFromWishlist(productId);
    } else {
      await addToWishlist(productId);
    }
    setLoading(false);
  };

  // 4. إرجاع شكل الزر (بنستخدم نفس الزر عشان الشكل يبقى موحد في الموقع كله)
  return (
    <WishListButton
      isInWishlist={isInWishlist}
      isLoading={loading}
      onClick={handleToggle}
    />
  );
}