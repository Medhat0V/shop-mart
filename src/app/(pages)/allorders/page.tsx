"use client";
import React, { useEffect, useState } from "react";
import EmptyOrders from "@/components/Orders/EmptyOrders";
import Loading from "@/app/loading";
import Image from "next/image";

export default function AllOrders() {
  const [orders, setOrders] = useState<any[]>([]); 
  const [loading, setLoading] = useState(true);
  const [hasToken, setHasToken] = useState(true); // سنستخدمها لمعرفة هل المستخدم مسجل دخول أم لا

  const fetchOrders = async () => {
    setLoading(true);
    try {
      // 1. مناداة الـ API بدون Headers يدوي، السيرفر سيقرأ الكوكيز تلقائياً
      const timestamp = new Date().getTime();
      const url = `/api/get-my-orders?t=${timestamp}`; 
      
      const res = await fetch(url, { 
          method: "GET",
          cache: 'no-store', 
      });

      // 2. إذا كان السيرفر رجع 401 (يعني مفيش توكين في الكوكيز)
      if (res.status === 401) {
         setHasToken(false);
         setOrders([]);
         return;
      }
      
      if (!res.ok) {
        throw new Error(`Failed to fetch orders with status: ${res.status}`);
      }

      const data = await res.json();

      if (data.orders && Array.isArray(data.orders)) {
        // ترتيب الطلبات: الأحدث أولاً
        const sortedOrders = data.orders.sort(
          (a: any, b: any) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        setOrders(sortedOrders);
      } else {
        setOrders([]);
      }
    } catch (err) {
      console.error("Error fetching orders:", err);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // جلب البيانات مباشرة عند التحميل
    fetchOrders();
  }, []);

  if (loading) return <Loading />;

  // عرض رسالة إذا لم يكن المستخدم مسجل دخول
  if (!hasToken) {
     return (
        <div className="flex min-h-[75vh] items-center justify-center flex-col">
            <h2 className="text-2xl my-4 text-red-600 font-bold">You must be logged in to view orders.</h2>
            <p className="text-gray-500">Please sign in to access your order history.</p>
        </div>
     );
  }

  // عرض شاشة العربة الفارغة
  if (orders.length === 0) return <EmptyOrders />;

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">My Orders History</h1>
      <div className="space-y-6">
        {orders.map((order) => (
          <div
            key={order._id}
            className="border rounded-xl p-6 bg-white shadow-lg hover:shadow-xl transition duration-300"
          >  
            {/* تفاصيل الطلب - الجزء العلوي */}
            <div className="flex flex-wrap justify-between items-center mb-4 border-b pb-4">
              <div>
                <p className="text-sm text-gray-500">Order ID: <span className="font-mono text-xs">{order._id}</span></p>
                <p className="text-xs text-gray-400 mt-1">
                  {new Date(order.createdAt).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-extrabold text-blue-700">
                 {order.totalOrderPrice} EGP
                </p>
                <p className="text-sm text-gray-500">Total Price</p>
                {/* حالة الدفع والتوصيل */}
                <div className="flex gap-2 mt-2 justify-end">
                  <span
                    className={`px-3 py-1 text-xs font-semibold rounded-full ${
                      order.isPaid
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {order.isPaid ? "Paid" : "Unpaid"}
                  </span>
                  <span
                    className={`px-3 py-1 text-xs font-semibold rounded-full ${
                      order.isDelivered
                        ? "bg-blue-100 text-blue-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {order.isDelivered ? "Delivered" : "Processing"}
                  </span>
                </div>
              </div>
            </div>

            {/* عناصر الطلب - الصور والتفاصيل */}
            <h3 className="font-semibold mb-3 text-gray-700">Ordered Items ({order.cartItems.length})</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {order.cartItems.map((item: any) => (
                <div
                  key={item._id}
                  className="flex gap-3 bg-gray-50 p-3 rounded-lg hover:bg-gray-100 transition border"
                >
                  <div className="relative w-16 h-16 shrink-0 rounded-md overflow-hidden">
                    <Image
                      src={item.product.imageCover}
                      alt={item.product.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center min-w-0">
                    <h3 className="text-sm font-semibold line-clamp-1">
                      {item.product.title}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">
                      <span className="font-medium">{item.count}</span> x {item.price} EGP
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}