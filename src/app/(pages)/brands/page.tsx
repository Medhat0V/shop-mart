"use client";

import { useEffect, useState } from "react";
import { BrandI } from "@/interfaces";
import { BrandCard } from "@/components/brandsCard/brandsCard";
import { Button } from "@/components/ui/button";
import { Grid, List, Loader } from "lucide-react";

export default function BrandsPage() {
  const [brands, setBrands] = useState<BrandI[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  async function fetchBrands() {
    try {
      setLoading(true);

      const response = await fetch("http://localhost:3000/api/get-brands");
      const data = await response.json();

      setBrands(data.data);
    } catch {
      setError("Failed to load brands. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchBrands();
  }, []);

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p className="text-purple-500 mb-4">{error}</p>
        <Button onClick={fetchBrands}>Try Again</Button>
      </div>
    );
  }

  // شكل الشبكة بناءً على وضع العرض
  const gridLayout =  
    viewMode === "grid"
      ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
      : "grid-cols-1";

  return (
    <div className="bg-purple-50">
      <div className="container mx-auto px-4 py-5">

        {/* العنوان */}
        <div className="mb-3">
          <h1 className="text-2xl font-bold mb-2">Brands</h1>
          <p className="text-muted-foreground">
            Explore our collection of trusted brands
          </p>
        </div>

        {/* أزرار تغيير طريقة العرض */}
        <div className="flex items-center gap-4 mb-8">
          <div className="flex items-center border rounded-md">
            <button
              className={`p-2 ${
                viewMode === "grid"
                  ? "bg-purple-500 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
              onClick={() => setViewMode("grid")}
            >
              <Grid className="h-4 w-4" />
            </button>

            <button
              className={`p-2 ${
                viewMode === "list"
                  ? "bg-purple-500 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
              onClick={() => setViewMode("list")}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* الشبكة */}
        {loading ? (
          <div className="flex justify-center items-center min-h-[200px]">
            <Loader className="animate-ping"/>
          </div>
        ) : (
          <div className={`grid gap-6 ${gridLayout}`}>
            {brands.map((brand) => (
              <BrandCard
                key={brand._id}
                item={brand}
                viewMode={viewMode}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
