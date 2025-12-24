import { ProductI } from "@/interfaces";

import ProductCardClient from "@/components/ProductCardClient/ProductCardClient";
 
export default async function Products() {
  const res = await fetch("https://ecommerce.routemisr.com/api/v1/products");
  const { data: products }: { data: ProductI[] } = await res.json();
  console.log(products);

  return (
    <>
      <div className="bg-purple-50">
        <p className="inline-block font-bold text-2xl pt-4 translate-x-1">
          Products
        </p>
        <div className="py-5 grid gap-6 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <div key={product.id}>
             <ProductCardClient product={product}/>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
