"use client";
import Loading from "@/app/loading";
import CheckOut from "@/components/checkOut/checkOut";
import { CartContext } from "@/components/context/cartContext";
import { Button } from "@/components/ui/button";
import { Loader, Trash2 } from "lucide-react";
import Link from "next/link";
import React, { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { removeCartItemAction, removeUserCartAction, updateCartItemAction } from "../products/_action/cartActions";


export default function Cart() {
  
 
  const { cartData, isLoading, getCart, setCartData } = useContext(CartContext);
  const [removingItemID, setRemovingItemID] = useState<null | string>(null)
  const [updatingItemID, setUpdatingItemID] = useState<null | string>(null)
  const [isRemovingCart, setIsRemovingCart] = useState<boolean>(false)


  useEffect(()=>{
    if(typeof cartData?.data?.products[0]?.product === 'string' || cartData === null){
         getCart()
    }
  },[cartData])

  async function removeCartItem(productId: string) {
    setRemovingItemID(productId);
    const data = await removeCartItemAction(productId); // استدعاء الأكشن
    if (data?.status === 'success') {
      toast.success('Item removed successfully!');
      setCartData(data);
    }
    setRemovingItemID(null);
  }

  // 2. تحديث الكمية
  async function updateCartItem(productId: string, count: number) {
    setUpdatingItemID(productId);
    const data = await updateCartItemAction(productId, count); // استدعاء الأكشن
    if (data?.status === 'success') {
      toast.success('Quantity updated!');
      setCartData(data);
    }
    setUpdatingItemID(null);
  }

  // 3. مسح العربة
  async function removeUserCart() {
    setIsRemovingCart(true);
    const data = await removeUserCartAction(); // استدعاء الأكشن
    if (data?.message === 'success') {
      toast.success('Cart cleared!');
      setCartData(null);
    }
    setIsRemovingCart(false);
  }
 


  return (
    <>
      {isLoading || typeof cartData?.data?.products[0]?.product === 'string' ? (
        <Loading />
      ) : (
        cartData?.numOfCartItems! > 0 ? <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold tracking-tight">Shopping Cart</h1>
          <p className="text-muted-foreground mt-1">
            {cartData?.numOfCartItems} items in your cart
          </p>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start mt-6 col-span-2">
         
            <div className="lg:col-span-2 space-y-4">
              {cartData?.data?.products.map((item) => (
                <div key={item._id}>
                
                  <div className="flex gap-4 rounded-xl border p-4 shadow-md bg-blue-100">
                    <img
                      src={item.product.imageCover}
                      alt={item.product.title}
                      className="w-24 h-24 rounded-lg object-cover md:w-28 md:h-28"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-semibold text-base md:text-lg line-clamp-2">
                            {item.product.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            {item.product.brand?.name} .
                            {item.product.category?.name}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="font-semibold">{item.price} EGP</div>
                         
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            disabled={item.count === 1}
                            onClick={()=>updateCartItem(item.product._id!, item.count-1)}
                            aria-label="decrease"
                            className="size-8 rounded-lg border hover:bg-accent cursor-pointer"
                          >
                            –
                          </button>
                          <span className="w-6 text-center font-medium">{updatingItemID === item.product._id ? <Loader className="animate-spin"/>: item.count}</span>
                          <button
                             onClick={()=>updateCartItem(item.product._id!, item.count+1)}
                            aria-label="increase"
                            className="size-8 rounded-lg border hover:bg-accent"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => removeCartItem(item.product._id!)}
                          aria-label="remove"
                          className="hover:underline text-sm cursor-pointer bg-red-600/80 text-white p-1 rounded-2xl"
                        >
                          {removingItemID === item.product._id ? <Loader className="animate-spin"/> : 'Remove Item'}
                          
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>


            {/* Order Summary */}
            <div className="lg:col-span-1 sticky top-18 ">
              <div className="rounded-xl border p-5 shadow-sm bg-blue-50">
                <h2 className="text-lg font-semibold">Order Summary</h2>

                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Subtotal ({cartData?.numOfCartItems} items)
                    </span>
                    <span className="font-semibold">{cartData?.data?.totalCartPrice} EGP</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Shipping
                    </span>
                    <span className="text-emerald-600 font-medium">Free</span>
                  </div>
                </div>

                <div className="my-4 border-t"></div>

                <div className="flex items-center justify-between">
                  <span className="text-base font-semibold">Total</span>
                  <span className="text-base font-bold">{cartData?.data?.totalCartPrice} EGP</span>
                </div>

                <a href="/products">
                  <button className="w-full cursor-pointer mt-3 h-11 rounded-xl border hover:bg-accent">
                    Continue Shopping
                  </button>
                </a>
                        
                <form>
                  {cartData?.cartId && <CheckOut cartId={cartData?.cartId}/>}
                </form>

                <button onClick={()=> removeUserCart()} className="flex items-center justify-center gap-2 rounded-xl text-sm font-medium mt-2 ms-auto text-destructive hover:text-destructive cursor-pointer">
                
                 {isRemovingCart ? <Loader className="animate-spin"/> : <Trash2/> } Clear Cart
                </button>
              </div>
            </div>
          </div>
        </div> :  <div className="flex min-h-[75vh] items-center justify-center flex-col"> 
          <h2 className="text-2xl my-4">Sorry, Your Cart Is Empty...!</h2>
           <Link href={'/products'}><Button>Add Products to your Cart</Button></Link>
        </div>
      )}
    </>
  );
}
