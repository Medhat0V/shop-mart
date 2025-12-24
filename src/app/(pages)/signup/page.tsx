"use client";
import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { redirect, useSearchParams } from "next/navigation";
import { Loader } from "lucide-react";
import toast from "react-hot-toast";
import Link from "next/link";



const phoneRegex = new RegExp(
  /^([+]?[\s0-9]+)?(\d{3}|\(\d{3}\))?\s*-?\s*\d{3}\s*-?\s*\d{4}$/
);

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").nonempty("Name is required"),
  email: z.string().email("Invalid email address").nonempty("Email is required"), 
  password: z.string().min(6, "Password must contain at least 6 characters").nonempty("Password is required"),
  repassword: z.string().min(6, "Password must contain at least 6 characters").nonempty("Please confirm your password"),
  

  phone: z.string()
    .regex(phoneRegex, 'Invalid phone number format')
    .min(10, "Phone number must be at least 10 digits")
    .nonempty("Phone number is required"),    
}).refine((data) => data.password === data.repassword, {
  message: "Passwords don't match",
  path: ["repassword"],
}); 

type FormFields = z.infer<typeof formSchema>;


export default function Signup() {
 const [isLoading, setIsLoading] = useState(false)

  const searchParams = useSearchParams()
  console.log(searchParams.get('error'));
  

     // 1. Define your form.
  const form = useForm<FormFields>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "", 
      email: "",
      password: "",
      repassword: "", 
      phone: "", 
    },
  })
 
  // 2. Define a submit handler.
  async function onSubmit(values: FormFields) {
    setIsLoading(true)
   
    const res = await fetch('https://ecommerce.routemisr.com/api/v1/auth/signup', {
        method: 'POST',
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          password: values.password,
          rePassword: values.repassword,
          phone: values.phone,
        }),
        headers: {
          'Content-Type': 'application/json',
        },
    }) 
    const data = await res.json();
    console.log(data);
    
    setIsLoading(false)
    toast.success('Signup successful! Please log in.');
    redirect('/login');
  }


  return (
    <>
      <div className="flex flex-col justify-center items-center min-h-[75vh]">
        <h1 className="my-3 text-2xl text-purple-600">Sign Up</h1>
       <Card className="p-5 w-sm">
         <Form {...form}>
          {searchParams.get('error') && <h3 className="text-red-500">{searchParams.get('error')}</h3>}
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>name</FormLabel>
                  <FormControl>
                    <Input type="text" placeholder="Your Name" {...field} />
                  </FormControl>
                  
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>email</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="userName@example.com" {...field} />
                  </FormControl>
                  
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>password</FormLabel>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>                                                           
                  
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="repassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Confirm Password</FormLabel>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>                                                           
                  
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField 
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone Number</FormLabel>
                  <FormControl>
                    <Input type="text" placeholder="01010700701" {...field} />
                  </FormControl>                                                           
                  
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button className="w-full cursor-pointer bg-purple-600" type="submit">{isLoading ? <Loader className="animate-spin text-purple-400" /> : "Submit"}</Button>
          </form>
        </Form>
       </Card>
        <p className="text-sm text-center pt-2">Already have an account? <Link href="/login" className="text-blue-500 underline">Login</Link></p>
      </div>
     
    </>
  );
}