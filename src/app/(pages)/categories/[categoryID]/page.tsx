
"use client";
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Loader } from 'lucide-react';
import { usePathname } from 'next/navigation'; 
import ProductCardClient from '@/components/ProductCardClient/ProductCardClient';
import { ProductI } from '@/interfaces'; 


interface CategoryDetailsI {
    name: string;
    image: string;
   
}

export default function CategoryProductsPage() {
    
    const pathname = usePathname(); 
    
    const [categoryId, setCategoryId] = useState<string | null>(null); 
    const [products, setProducts] = useState<ProductI[]>([]);
    const [categoryDetails, setCategoryDetails] = useState<CategoryDetailsI | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    
    
    // 1. جلب الـ ID من المسار وبدء جلب البيانات
    useEffect(() => {
        if (!pathname) return;

        // استخراج الـ ID من المسار (مثلاً من /categories/ID_الكاتيجوري)
        const pathParts = pathname.split('/');
        const extractedId = pathParts[pathParts.length - 1]; 
        
        if (!extractedId || extractedId === 'categories') {
            setIsLoading(false);
            setError("Invalid Category ID in URL.");
            return;
        }

        setCategoryId(extractedId);
        
        // 💡 الـ Endpoints
        const PRODUCTS_API_URL = `https://ecommerce.routemisr.com/api/v1/products?category=${extractedId}`;
        const CATEGORY_DETAILS_API_URL = `https://ecommerce.routemisr.com/api/v1/categories/${extractedId}`;

        async function fetchCategoryData() {
            setIsLoading(true);
            setError(null);

            try {
                // جلب تفاصيل الكاتيجوري والمنتجات معاً
                const [categoryRes, productsRes] = await Promise.all([
                    axios.get(CATEGORY_DETAILS_API_URL),
                    axios.get(PRODUCTS_API_URL),
                ]);
                
                setCategoryDetails(categoryRes.data.data);
                setProducts(productsRes.data.data);
                
            } catch (err: any) {
                console.error("Error fetching category data:", err);
                setError("Could not load category details or products.");
            } finally {
                setIsLoading(false);
            }
        }

        fetchCategoryData();
    }, [pathname]); // تعتمد على تغيير المسار


    // 3. عرض شاشة التحميل
    if (isLoading) {
        return (
            <div className="container mx-auto px-4 py-12 text-center min-h-[500px] flex justify-center items-center">
                <Loader className="h-8 w-8 animate-spin text-purple-600" />
            </div>
        );
    }
    
    // 4. عرض شاشة الخطأ
    if (error) {
        return (
            <div className="container mx-auto px-4 py-12 text-center">
                <p className="text-red-500 text-xl mb-4">{error}</p>
                <p className='text-gray-500'>Category ID: <span className='font-mono'>{categoryId || "N/A"}</span></p>
            </div>
        );
    }

    // 5. عرض محتوى الصفحة
    return (
        <div className="container mx-auto px-4 py-8">
            {/* عنوان الكاتيجوري وتفاصيله */}
            <div className="flex items-center mb-6 border-b pb-4">
                {categoryDetails?.image && (
                    <img 
                        src={categoryDetails.image} 
                        alt={categoryDetails.name} 
                        className="w-20 h-20 object-contain mr-4 border rounded-lg p-2 bg-white"
                    />
                )}
                <h1 className="text-4xl font-extrabold text-gray-800">
                    {categoryDetails?.name} Products
                </h1>
            </div>
            
            {/* عرض المنتجات */}
            {products.length === 0 ? (
                <p className="text-xl text-gray-500 text-center mt-10">
                    No products found in the category <span className='font-semibold'>{categoryDetails?.name}</span>.
                </p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <ProductCardClient 
                            key={product._id} 
                            product={product} 
                        />
                    ))}
                </div>
            )}
        </div>
    );
}