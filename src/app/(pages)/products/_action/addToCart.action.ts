'use server'

import { getUserToken } from "@/app/Helpers/getUserToken";



export async function addToCartAction(productID: string) {

   const token = await getUserToken()
    
     const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/cart`,{
            method: 'POST',
            body:JSON.stringify({ productId: productID }),
            headers:{
                token: token!,
                'content-type':'application/json'
            }
        })

        const data = await res.json()

    return data;
}