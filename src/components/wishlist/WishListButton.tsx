"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { Heart, Loader2 } from "lucide-react";

interface WishListButtonProps {
  isInWishlist: boolean;
  isLoading: boolean;
  onClick: () => void;
}

export default function WishListButton({ isInWishlist, isLoading, onClick }: WishListButtonProps) {
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={onClick}
      disabled={isLoading}
      className="rounded-full hover:bg-pink-50"
    >
      {isLoading ? (
        <Loader2 className="h-5 w-5 animate-spin text-gray-400" />
      ) : (
        <Heart
          className={`h-6 w-6 transition-colors duration-300 ${
            isInWishlist ? "fill-red-500 text-red-500" : "text-gray-500 hover:text-red-500"
          }`}
        />
      )}
    </Button>
  );
}