// 📁 src/components/categoryCard/categoryCard.tsx
"use client";

import Image from "next/image";
import Link from "next/link"; // 👈 استيراد Link
import { Category } from "@/interfaces";

interface Props {
  item: Category;
  viewMode: "grid" | "list";
}

export function CategoryCard({ item, viewMode }: Props) {
  // المسار الديناميكي سيكون /categories/[categoryID]
  const linkPath = `/categories/${item._id}`; 
    
  // شكل البطاقة حسب الوضع
  const cardLayout =
    viewMode === "grid"
      ? "flex flex-col"
      : "flex flex-row items-center";

  // حجم الصورة حسب الوضع
  const imageSize =
    viewMode === "grid"
      ? "h-48 w-full"
      : "h-24 w-24 shrink-0";

  // مكان الاسم
  const detailsPadding = 
    viewMode === "grid"
      ? "p-4 flex flex-col"
      : "p-4 flex flex-col pl-4";

  return (
    // ⭐️ تغليف البطاقة بالكامل بالـ Link وإضافة تأثير تفاعلي
    <Link href={linkPath} className="block group">
      <div
        className={`rounded-lg border bg-card text-card-foreground shadow-sm transition-all duration-300 group-hover:shadow-xl group-hover:scale-[1.02] cursor-pointer ${cardLayout}`}
      >
        <div className={`relative ${imageSize}`}>
          <Image
            src={item.image || "/placeholder-category.png"}
            alt={item.name}
            fill
            className="h-full w-full object-contain rounded-t-lg"
          />
        </div>

        <div className={detailsPadding}>
          <h3 className="text-lg font-semibold truncate group-hover:text-purple-600 transition-colors">
            {item.name}
          </h3>
        </div>
      </div>
    </Link>
  );
}