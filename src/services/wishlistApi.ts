import axios from "axios";
import { getClientToken } from "@/app/Helpers/clientAuth"; // تأكد من المسار الصحيح للهيلبر

const BASE_URL = "https://ecommerce.routemisr.com/api/v1/wishlist";

// جلب التوكن
function getHeaders() {
  const token = getClientToken();
  return { token: token }; // الـ API يطلب التوكن باسم token في الهيدر
}

// 1. جلب الـ Wishlist
export async function getWishlistAPI() {
  const headers = getHeaders();
  if (!headers.token) return null;

  try {
    const { data } = await axios.get(BASE_URL, { headers });
    return data; // يرجع { status: "success", count: 5, data: [...] }
  } catch (error) {
    throw error;
  }
}

// 2. إضافة للـ Wishlist
export async function addToWishlistAPI(productId: string) {
  const headers = getHeaders();
  if (!headers.token) throw new Error("No token found");

  try {
    const { data } = await axios.post(
      BASE_URL, 
      { productId }, 
      { headers }
    );
    return data;
  } catch (error) {
    throw error;
  }
}

// 3. حذف من الـ Wishlist
export async function removeFromWishlistAPI(productId: string) {
  const headers = getHeaders();
  if (!headers.token) throw new Error("No token found");

  try {
    const { data } = await axios.delete(`${BASE_URL}/${productId}`, { headers });
    return data;
  } catch (error) {
    throw error;
  }
}