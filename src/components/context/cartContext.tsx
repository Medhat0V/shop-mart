'use client';
import { createContext, ReactNode, useEffect, useState } from "react";
import { CartResponse } from "@/interfaces"; 

export const CartContext = createContext<{
    cartData: CartResponse | null;
    setCartData: (value: CartResponse | null) => void;
    isLoading: boolean;
    setIsLoading: (value: boolean) => void;
    getCart: () => Promise<void>;
    userId: string | null;
    setUserId: (value: string | null) => void;
}>({
    cartData: null,
    setCartData: () => {},
    isLoading: false,
    setIsLoading: () => {},
    getCart: async () => {},
    userId: null,
    setUserId: () => {}
});

// مفتاح التخزين الأساسي لهوية المستخدم
const USER_ID_STORAGE_KEY = "fixed_userId";

export default function CartContextProvider({ children }: { children: ReactNode }) {
    const [cartData, setCartData] = useState<CartResponse | null>(null);
    const [userId, setUserId] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    async function getCart() {
        setIsLoading(true);
        try {
            const res = await fetch('/api/get-cart');
            
            // إذا فشل جلب العربة (قد تكون محذوفة بعد الدفع)، نتوقف ونحافظ على الـ ID الحالي
            if (!res.ok) {
                setIsLoading(false);
                return;
            }

            const data: CartResponse = await res.json();
            setCartData(data);

            // المنطق الأهم: تثبيت الـ ID لتجنب فقدان الطلبات
            if (data?.data?.cartOwner) {
                const incomingId = data.data.cartOwner;
                const storedId = localStorage.getItem(USER_ID_STORAGE_KEY);
                
                if (!storedId) {
                    // إذا كان أول مرة: نحفظ الـ ID ونثبته كمعرف للمستخدم الضيف
                    setUserId(incomingId);
                    localStorage.setItem(USER_ID_STORAGE_KEY, incomingId);
                } else {
                    // إذا كان الـ ID محفوظاً، نستخدمه لضمان الاستمرارية
                   setUserId(storedId);
                }
            }
        } catch (err) {
            console.error("Error fetching cart:", err);
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        // عند التحميل: أولاً، حاول استعادة الـ ID المثبت من الذاكرة
        if (typeof window !== "undefined") {
            const savedId = localStorage.getItem(USER_ID_STORAGE_KEY);
            if (savedId) {
                setUserId(savedId);
            }
        }
        // ثانياً: حاول جلب العربة لتحديث البيانات أو تأكيد الهوية
        getCart();
    }, []);

    return (
        <CartContext.Provider value={{ cartData, setCartData, isLoading, setIsLoading, getCart, userId, setUserId }}>
            {children}
        </CartContext.Provider>
    );
}