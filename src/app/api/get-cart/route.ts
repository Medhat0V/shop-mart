import { getUserToken } from "@/app/Helpers/getUserToken"
import { CartResponse } from "@/interfaces"
import { NextResponse } from "next/server"

export async function GET(){
    
   const token = await getUserToken()
   
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/cart`,{
               method: 'GET', 
               headers:{
                   token: token!
               }
             })
              const data: CartResponse = await res.json()
              return NextResponse.json(data)
}