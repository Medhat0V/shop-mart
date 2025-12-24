"use client";
import React, { useContext } from "react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu";
import Link from "next/link";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Loader, ShoppingCartIcon, UserIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CartContext } from "../context/cartContext";
import { signOut, useSession } from "next-auth/react";

export default function Navbar() {
  const { data: session, status } = useSession();
  const { cartData, isLoading } = useContext(CartContext);
  console.log(session);
 
  console.log(cartData?.numOfCartItems);

  return (
    <>
      <nav className="bg-purple-300/50 text-2xl font-semibold py-2 fixed top-0 left-0 right-0 z-99">
        <div className="container mx-auto px-5">
          <div className="flex justify-between items-center">
            <h1>
              <Link href={"/"}>Shop-Mart</Link>
            </h1>

            {/* 1. القائمة الرئيسية (NavigationMenu) */}
            {/* ⭐️ تم إضافة hidden لإخفائها على الموبايل و md:block لإظهارها على الشاشات المتوسطة والكبيرة */}
            
              <NavigationMenu className="hidden md:block">
                <NavigationMenuList className="flex gap-4">
                  <NavigationMenuItem>
                    <NavigationMenuLink asChild>
                      <Link href="/products">Products</Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <NavigationMenuLink asChild>
                      <Link href="/brands">Brands</Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <NavigationMenuLink asChild>
                      <Link href="/categories">Categories</Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <NavigationMenuLink asChild>
                      <Link href="/wishlist">wishlist</Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <NavigationMenuLink asChild>
                      <Link href="/allorders">Orders</Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
           

            <div className="flex gap-2 items-center">
              {/* تظهر اسم المستخدم فقط على الشاشات الكبيرة */}
              {status === 'authenticated' && <h2 className="text-sm hidden md:block">Hi, {session.user?.name}</h2>}
              
              <DropdownMenu modal={false}>
                <DropdownMenuTrigger>
                  <UserIcon />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="z-100">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  
                  {/* هنا يتم عرض قائمة التنقل على الموبايل */}
                  {status === "authenticated" && (
                    <div className="md:hidden">
                       <Link href="/products"><DropdownMenuItem>Products</DropdownMenuItem></Link>
                       <Link href="/brands"><DropdownMenuItem>Brands</DropdownMenuItem></Link>
                       <Link href="/categories"><DropdownMenuItem>Categories</DropdownMenuItem></Link>
                       <Link href="/wishlist"><DropdownMenuItem>Wishlist</DropdownMenuItem></Link>
                       <Link href="/allorders"><DropdownMenuItem>Orders</DropdownMenuItem></Link>
                       <DropdownMenuSeparator />
                    </div>
                  )}

                  {/* الروابط الخاصة بالـ Authentication */}
                  {status === "authenticated" ? (
                    <>
                      <Link href={"/profile"}>
                        <DropdownMenuItem>Profile</DropdownMenuItem>
                      </Link>
                      <DropdownMenuItem onClick={()=>signOut({callbackUrl:'/'})}>Log Out</DropdownMenuItem>
                    </>
                  ) : (
                    <>
                      <Link href={"/login"}>
                        <DropdownMenuItem>Login</DropdownMenuItem>
                      </Link>
                      <Link href={"/signup"}>
                        <DropdownMenuItem>Register</DropdownMenuItem>
                      </Link>
                    </>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>

              {status === "authenticated" && (
                <div className="relative">
                  <Link href={"/cart"}>
                    <ShoppingCartIcon />
                    <Badge className="absolute -top-3 -right-2 h-5 min-w-5 rounded-full px-1 font-mono tabular-nums">
                      {isLoading ? (
                        <Loader className="animate-spin" />
                      ) : (
                        cartData?.numOfCartItems
                      )}
                    </Badge>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}