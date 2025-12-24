"use client";
import { addToWishlistAPI, getWishlistAPI, removeFromWishlistAPI } from "@/services";
import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";

import toast from "react-hot-toast";

interface WishlistContextType {
  wishlistCount: number;
  wishlistIds: string[]; // مصفوفة فيها الـ IDs للمنتجات المضافة عشان القلب ينور
  addToWishlist: (productId: string) => Promise<void>;
  removeFromWishlist: (productId: string) => Promise<void>;
  checkIsInWishlist: (productId: string) => boolean;
  refreshWishlist: () => Promise<void>;
}

export const WishlistContext = createContext<WishlistContextType | null>(null);

export default function WishlistProvider({ children }: { children: ReactNode }) {
  const [wishlistCount, setWishlistCount] = useState(0);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]); // بنخزن الـ IDs بس للسرعة

  // دالة لجلب البيانات وتحديث الحالة
  async function refreshWishlist() {
    try {
      const res = await getWishlistAPI();
      if (res && res.status === "success") {
        setWishlistCount(res.count);
        // بنعمل ماب عشان ناخد الـ ID بس من المنتجات
        const ids = res.data.map((item: any) => item._id);
        setWishlistIds(ids);
      }
    } catch (error) {
      console.error("Error fetching wishlist", error);
    }
  }

  // أول ما الموقع يفتح نجيب الداتا
  useEffect(() => {
    refreshWishlist();
  }, []);

  // إضافة
  async function addToWishlist(productId: string) {
    try {
      const res = await addToWishlistAPI(productId);
      if (res.status === "success") {
        toast.success(res.message || "Added to wishlist ❤️");
        // تحديث الـ IDs والعدد بناء على رد السيرفر
        setWishlistIds(res.data); // الـ API هنا بيرجع مصفوفة IDs جديدة
        setWishlistCount((prev) => prev + 1); // تحديث متفائل للعدد
        return res;
      }
    } catch (error) {
      toast.error("Failed to add to wishlist");
    }
  }

  // حذف
  async function removeFromWishlist(productId: string) {
    try {
      const res = await removeFromWishlistAPI(productId);
      if (res.status === "success") {
        toast.success(res.message || "Removed from wishlist 💔");
        setWishlistIds(res.data); // الـ API بيرجع مصفوفة IDs محدثة
        setWishlistCount((prev) => prev - 1);
        return res;
      }
    } catch (error) {
      toast.error("Failed to remove from wishlist");
    }
  }

  function checkIsInWishlist(productId: string) {
    return wishlistIds.includes(productId);
  }

  return (
    <WishlistContext.Provider
      value={{
        wishlistCount,
        wishlistIds,
        addToWishlist,
        removeFromWishlist,
        checkIsInWishlist,
        refreshWishlist
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}