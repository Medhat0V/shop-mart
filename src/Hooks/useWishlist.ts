// // src/hooks/useWishlist.ts
// "use client";

// import { useState, useEffect } from "react";
// import toast from "react-hot-toast";
// import {
//   addToWishlistAPI,  
//   getWishlistAPI,
//   removeFromWishlistAPI,
// } from "@/services/wishlistApi";

// export function useWishlist(productId: string) {
//   const [isInWishlist, setIsInWishlist] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);

//   const token =
//     typeof window !== "undefined" ? localStorage.getItem("token") : null;
//   const isAuthenticated = !!token;

//   async function toggleWishlist() {
//     if (!isAuthenticated) {
//       toast.error("You must be logged in to manage wishlist");
//       return;
//     }

//     const previous = isInWishlist;
//     setIsInWishlist(!previous); // optimistic UI

//     try {
//       setIsLoading(true);

//       const action = previous ? removeFromWishlistAPI : addToWishlistAPI;
//       const res = await action(productId);

//       if (res.status === "success") {
//         toast.success(previous ? "Removed from wishlist" : "Added to wishlist");
//       } else {
//         setIsInWishlist(previous);
//         toast.error(res.message || "Failed");
//       }
//     } catch (err) {
//       console.error(err);
//       setIsInWishlist(previous);
//       toast.error("Something went wrong");
//     } finally {
//       setIsLoading(false);
//     }
//   }

//   useEffect(() => {
//     if (!isAuthenticated) return;

//     (async () => {
//       try {
//         const wishlist = await getWishlistAPI();
//         const exists = wishlist.data?.some((item: any) => item._id === productId);
//         setIsInWishlist(!!exists);
//       } catch {
//         console.error("Failed loading wishlist");
//       }
//     })();
//   }, [productId]);

//   return { isInWishlist, isLoading, toggleWishlist };
// }
