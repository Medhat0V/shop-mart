
"use client";
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Loader } from 'lucide-react';
import { usePathname } from 'next/navigation'; 
import ProductCardClient from '@/components/ProductCardClient/ProductCardClient';
import { ProductI } from '@/interfaces'; 

// واجهة بسيطة لتفاصيل البراند
interface BrandDetailsI {
    name: string;
    image: string;
}

export default function BrandProductsPage() {
    
    // 1. تعريف الحالات الأساسية (States) بالأسماء القياسية
    const pathname = usePathname(); 
    const [brandId, setBrandId] = useState<string | null>(null); 
    const [products, setProducts] = useState<ProductI[]>([]);
    const [brandDetails, setBrandDetails] = useState<BrandDetailsI | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    
    
    // 2. دالة جلب البيانات والتحقق من الـ ID (تعتمد على تغيير المسار)
    useEffect(() => {
        // نتحقق أولاً من وجود المسار الكامل
        if (!pathname) return;

        // أ. استخراج الـ ID من المسار الحالي (مثلاً من /brands/12345678)
        const pathParts = pathname.split('/');
        const extractedId = pathParts[pathParts.length - 1]; 
        
        // التحقق من صلاحية الـ ID
        if (!extractedId || extractedId === 'brands') {
            setIsLoading(false);
            setError("Invalid Brand ID in URL.");
            return;
        }

        // حفظ الـ ID والبدء في جلب البيانات
        setBrandId(extractedId);
        
        const PRODUCTS_API_URL = `https://ecommerce.routemisr.com/api/v1/products?brand=${extractedId}`;
        const BRAND_DETAILS_API_URL = `https://ecommerce.routemisr.com/api/v1/brands/${extractedId}`;

        async function fetchBrandData() {
            setIsLoading(true);
            setError(null);

            try {
                // طلبين متزامنين (جلب تفاصيل البراند والمنتجات)
                const [brandRes, productsRes] = await Promise.all([
                    axios.get(BRAND_DETAILS_API_URL),
                    axios.get(PRODUCTS_API_URL),
                ]);
                
                // تحديث الحالات بالبيانات المستلمة
                setBrandDetails(brandRes.data.data);
                setProducts(productsRes.data.data);
                
            } catch (err: any) {
                console.error("Error fetching brand data:", err);
                setError("Could not load brand details or products.");
            } finally {
                setIsLoading(false);
            }
        }

        fetchBrandData();
    }, [pathname]); // تعتمد على تغيير المسار فقط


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
                <p className='text-gray-500'>ID: <span className='font-mono'>{brandId || "N/A"}</span></p>
            </div>
        );
    }

    // 5. عرض محتوى الصفحة
    return (
        <div className="container mx-auto px-4 py-8">
            {/* عنوان البراند وتفاصيله */}
            <div className="flex items-center mb-6 border-b pb-4">
                {brandDetails?.image && (
                    <img 
                        src={brandDetails.image} 
                        alt={brandDetails.name} 
                        className="w-20 h-20 object-contain mr-4 border rounded-lg p-2 bg-white"
                    />
                )}
                <h1 className="text-4xl font-extrabold text-gray-800">
                    {brandDetails?.name} Products
                </h1>
            </div>
            
            {/* عرض المنتجات */}
            {products.length === 0 ? (
                <p className="text-xl text-gray-500 text-center mt-10">
                    No products found under the brand <span className='font-semibold'>{brandDetails?.name}</span>.
                </p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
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