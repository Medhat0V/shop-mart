'use client'
import React, { useContext, useState } from 'react'
import { Button } from '../ui/button'
import { Loader, ShoppingCartIcon } from 'lucide-react'
import Loading from '../../app/loading';
import toast from 'react-hot-toast';
import { CartContext } from '../context/cartContext';
import { addToCartAction } from '@/app/(pages)/products/_action/addToCart.action';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';


export default function AddToCardBTN({productID}:{productID: string}) {
 const session = useSession()
 const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)
    const {getCart, setCartData} = useContext(CartContext)

   async function addProductToCart (){
       if(session.status === "authenticated"){
             setIsLoading(true)
        const data = await addToCartAction(productID)
        data.status === 'success' && toast.success('Product Added Successfully')
        setCartData(data)
        setIsLoading(false)
       } else{
        toast.error('please, You need to login first')
        router.push('/login')
       } 
    }


  return (
    <>
      <Button disabled={isLoading} onClick={addProductToCart} className="grow cursor-pointer w-full">{isLoading ? <Loader className='animate-spin'/> : <ShoppingCartIcon/>} {isLoading? 'Processing...' : 'Add to Cart'}</Button>

    </>
  )
}
