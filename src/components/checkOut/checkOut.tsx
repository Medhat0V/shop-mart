'use client'
import React, { useRef } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@radix-ui/react-dropdown-menu";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import toast from "react-hot-toast";

export default function CheckOut({cartId}: {cartId: string}) {
  
    const detailsInput = useRef<HTMLInputElement | null>(null)
    const cityInput = useRef<HTMLInputElement | null>(null)
    const phoneInput = useRef<HTMLInputElement | null>(null)

    async function checkOutSession(){
       const shippingAddress ={
         details: detailsInput.current?.value,
         city: cityInput.current?.value,
         phone:phoneInput.current?.value
       }
   
       const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000`,{
          method: 'POST',
          body: JSON.stringify({shippingAddress}),
          headers:{
            token : 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5MmIwYTU5ODRkOTUwYzkwMjM4MTA2NyIsIm5hbWUiOiJBbGkyMiIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzY0NDI4Mzc3LCJleHAiOjE3NzIyMDQzNzd9.VNvdctq7BLj1XhtgjPwqs2Xu3An3-myIv08mfycb7NI',
            'content-type' : 'application/json'
          }
       })
       const data = await res.json()
       if(data.status === 'success'){
          window.location.href = data.session.url
       }
       
     }

     async function cashCheckOut(){
        const shippingAddress ={
         details: detailsInput.current?.value,
         city: cityInput.current?.value,
         phone:phoneInput.current?.value
       }

       const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/${cartId}`,{
         method: 'POST',
         body: JSON.stringify({shippingAddress}),
          headers:{
            token : 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5MmIwYTU5ODRkOTUwYzkwMjM4MTA2NyIsIm5hbWUiOiJBbGkyMiIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzY0NDI4Mzc3LCJleHAiOjE3NzIyMDQzNzd9.VNvdctq7BLj1XhtgjPwqs2Xu3An3-myIv08mfycb7NI',
            'content-type' : 'application/json'
          }
       })

       const data = await res.json()
       
        if(data?.status === 'success'){
          toast.success('Done, Your Order placed successfully!')
          window.location.href = '/allorders'
       }

     }

     

  return (
    <>
      <Dialog>
        
          <DialogTrigger asChild>
            <Button
              type="button"
              variant="outline"
              className="w-full cursor-pointer mt-5 h-11 rounded-xl bg-primary text-white font-medium hover:bg-primary/95 hover:text-white"
            >
              Proceed to Checkout
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add Shipping Address</DialogTitle>
              <DialogDescription className="text-red-500">
                Please, Make sure you are entering the correct data.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4">
              <div className="grid gap-3">
                <Label>City:</Label>
                <Input ref={cityInput} id="city" name="City" />
              </div>
              <div className="grid gap-3">
                <Label>Details:</Label>
                <Input ref={detailsInput} id="details" name="details" />
              </div>
              <div className="grid gap-3">
                <Label>Phone:</Label>
                <Input ref={phoneInput} id="phone" name="phone" />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit" onClick={()=>checkOutSession()}>VISA</Button>
              <Button type="submit" onClick={()=>cashCheckOut()}>Cash on delivery</Button>
            </DialogFooter>
          </DialogContent>
        
      </Dialog>
    </>
  );
}
