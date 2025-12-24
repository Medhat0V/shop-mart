import { Button } from "@/components/ui/button";

import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
   <>
    <div className="bg-gray-50 min-h-[90vh] flex items-center">
      <div className="w-full">
        <div className="text-center space-y-4 sm:space-y-6">
          <h1 className="text-3xl font-bold sm:text-4xl md:text-5xl lg:text-6xl">
            Welcome to Shop-Mart
          </h1>
          <p className="text-muted-foreground sm:hidden">
            Shop tech, fashion, and more with fast shipping.
          </p>
          <p className="sm:text-lg md:text-xl text-muted-foreground sm:max-w-xl md:max-w-2xl mx-auto hidden sm:block">
            Discover the latest technology, fashion, and lifestyle products. Quality guaranteed with fast shipping and excellent customer service.
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" className=" sm:text-lg sm:px-8 bg-purple-500 hover:bg-purple-600">
              <Link href={"/products"}>Shop Now</Link>
            </Button>
            <Button variant="outline" size="lg" className=" sm:text-lg sm:px-8">
              <Link href={"/categories"}>Browse Categories</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
   </>
  );
}
