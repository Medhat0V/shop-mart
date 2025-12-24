"use client";

import { useEffect, useState } from "react";
import { Category } from "@/interfaces";
import { CategoryCard } from "@/components/categoryCard/categoryCard";
import { Button } from "@/components/ui/button";
import { Grid, List, Loader } from "lucide-react";


export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  async function fetchCategories() {
    try {
      setLoading(true);

      const response = await fetch("https://ecommerce.routemisr.com/api/v1/categories");
      const data = await response.json();

      setCategories(data.data);
    } catch {
      setError("Failed to load categories. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p className="text-purple-500 mb-4">{error}</p>
        <Button onClick={fetchCategories}>Try Again</Button>
      </div>
    );
  }

  // شكل الشبكة حسب الوضع
  const gridLayout =
    viewMode === "grid"
      ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
      : "grid-cols-1";

  return (
    <div className="bg-purple-50">
      <div className="container mx-auto px-4 py-5">

        <div className="mb-8 sm:mb-3">
          <h1 className="text-2xl font-bold mb-2">Categories</h1>
          <p className="text-muted-foreground">Browse products by category</p>
        </div>

        {/* أزرار تغيير العرض */}
        <div className="flex items-center gap-4 mb-8">
          <div className="flex items-center border rounded-md">
            <button
              className={`p-2 ${viewMode === "grid" ? "bg-purple-500 text-white" : "text-gray-700 hover:bg-gray-100"}`}
              onClick={() => setViewMode("grid")}
            >
              <Grid className="h-4 w-4" />
            </button>

            <button
              className={`p-2 ${viewMode === "list" ? "bg-purple-500 text-white" : "text-gray-700 hover:bg-gray-100"}`}
              onClick={() => setViewMode("list")}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* محتوى الصفحة */}
        {loading ? (
          <div className="flex justify-center items-center min-h-[200px]">
            <Loader className="animate-ping"/>
          </div>
        ) : (
          <div className={`grid gap-6 ${gridLayout}`}>
            {categories.map((category) => (
              <CategoryCard
                key={category._id}
                item={category}
                viewMode={viewMode}
              />
            ))}
          </div> 
        )}
      </div>
    </div>
  );
}
