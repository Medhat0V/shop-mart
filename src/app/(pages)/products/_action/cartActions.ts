
"use server"

import { getUserToken } from "@/app/Helpers/getUserToken";

const BASE_URL = "https://ecommerce.routemisr.com/api/v1/cart";

// 1. حذف منتج معين
export async function removeCartItemAction(productId: string) {
    const token = await getUserToken();
    const res = await fetch(`${BASE_URL}/${productId}`, {
        method: 'DELETE',
        headers: { token: token || "" }
    });
    return await res.json();
}

// 2. تحديث الكمية
export async function updateCartItemAction(productId: string, count: number) {
    const token = await getUserToken();
    const res = await fetch(`${BASE_URL}/${productId}`, {
        method: 'PUT',
        body: JSON.stringify({ count }),
        headers: { 
            token: token || "",
            'content-type': 'application/json'
        }
    });
    return await res.json();
}

// 3. مسح العربة بالكامل
export async function removeUserCartAction() {
    const token = await getUserToken();
    const res = await fetch(`${BASE_URL}`, {
        method: 'DELETE',
        headers: { token: token || "" }
    });
    return await res.json();
}