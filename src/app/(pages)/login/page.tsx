// 📁 src/app/(pages)/login/page.tsx
"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { Loader } from "lucide-react";
import { Card } from "@/components/ui/card"; 

// 1. تعريف القواعد (Validation)
const loginSchema = z.object({
  email: z.string().email("Invalid email").nonempty("Email is required"),
  password: z.string().min(6, "Min 6 chars").nonempty("Password is required"),
});
const emailSchema = z.object({ email: z.string().email("Invalid email").nonempty("Required") });
const codeSchema = z.object({ resetCode: z.string().length(6, "Must be 6 digits").nonempty("Required") });
const passwordSchema = z.object({ newPassword: z.string().min(6, "Min 6 chars").nonempty("Required") });

// 2. تعريف أنواع البيانات
type LoginForm = z.infer<typeof loginSchema>;
type EmailForm = z.infer<typeof emailSchema>;
type CodeForm = z.infer<typeof codeSchema>;
type PasswordForm = z.infer<typeof passwordSchema>;

// تعريف خطوات الصفحة
type Step = "login" | "requestEmail" | "verifyCode" | "resetPassword";

export default function Login() {
  // المتغيرات (State)
  const [step, setStep] = useState<Step>("login");
  const [isLoading, setIsLoading] = useState(false);
  const [resetEmail, setResetEmail] = useState(""); 
  const [message, setMessage] = useState({ type: "", text: "" }); 

  // تعريف النماذج (Forms)
  const loginForm = useForm<LoginForm>({ resolver: zodResolver(loginSchema) });
  const emailForm = useForm<EmailForm>({ resolver: zodResolver(emailSchema) });
  const codeForm = useForm<CodeForm>({ resolver: zodResolver(codeSchema) });
  const passwordForm = useForm<PasswordForm>({ resolver: zodResolver(passwordSchema) });

  const apiBaseUrl = "https://ecommerce.routemisr.com/api/v1/auth";

  // دالة مساعدة لعرض الرسائل
  const showMsg = (type: "error" | "success", text: string) => setMessage({ type, text });

  // ⭐️ دالة مساعدة لحفظ التوكن (مطلوب للوصول إليه في Client Components الأخرى)
  const saveToken = (token: string) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('userToken', token); // تخزين التوكن في Local Storage
    }
  };

  // === الدوال (Logic) ===

  // 1. تسجيل الدخول
  async function handleLogin(data: LoginForm) {
    setIsLoading(true); setMessage({ type: "", text: "" });
    
    try {
      // 1. استدعاء API تسجيل الدخول للحصول على التوكن
      // هذا الاستدعاء ضروري للحصول على التوكن الخارجي
      const res = await axios.post(`${apiBaseUrl}/signin`, data); 
      
      if (res.data.token) {
        saveToken(res.data.token); // 🔑 حفظ التوكن أولاً (النقطة الحاسمة)
        
        // 2. استخدام NextAuth.signIn لإعداد جلسة NextAuth (اختياري لكن ضروري لـ next-auth/jwt)
        // يتم استخدام نفس بيانات الدخول لتجنب التعقيد
        await signIn("credentials", { ...data, redirect: false }); 
        
        window.location.href = "/"; // التوجيه بعد النجاح
      } 
    } catch (err: any) {
        // التعامل مع أخطاء الـ API
        showMsg("error", err.response?.data?.message || "Invalid email or password");
    }

    setIsLoading(false);
  }

  // 2. إرسال الإيميل (Forgot Password)
  async function handleSendEmail(data: EmailForm) {
    setIsLoading(true); setMessage({ type: "", text: "" });
    try {
      const res = await axios.post(`${apiBaseUrl}/forgotPasswords`, data);
      if (res.data.statusMsg === "success") {
        setResetEmail(data.email); 
        showMsg("success", "Code sent to your email!");
        setStep("verifyCode"); 
      }
    } catch (err: any) {
      showMsg("error", err.response?.data?.message || "Failed to send code");
    }
    setIsLoading(false);
  }

  // 3. التحقق من الكود
  async function handleVerifyCode(data: CodeForm) {
    setIsLoading(true); setMessage({ type: "", text: "" });
    try {
      const res = await axios.post(`${apiBaseUrl}/verifyResetCode`, data);
      if (res.data.status === "Success" || res.data.status === "success") {
        showMsg("success", "Code Verified! Enter new password.");
        setStep("resetPassword"); 
      } else {
        showMsg("error", "Something went wrong, please try again.");
      }
    } catch (err: any) {
      showMsg("error", err.response?.data?.message || "Invalid Code");
    }
    setIsLoading(false);
  }

  // 4. تغيير الباسورد وتسجيل الدخول
  async function handleResetPassword(data: PasswordForm) {
    setIsLoading(true); setMessage({ type: "", text: "" });
    try {
      const res = await axios.put(`${apiBaseUrl}/resetPassword`, {
        email: resetEmail, 
        newPassword: data.newPassword
      });

      if (res.data.token) {
        saveToken(res.data.token); // 🔑 حفظ التوكن الجديد بعد إعادة التعيين
        showMsg("success", "Password Reset! Logging you in...");
        
        // تسجيل دخول تلقائي
        const loginRes = await signIn("credentials", {
          email: resetEmail,
          password: data.newPassword,
          redirect: false,
        });

        if (!loginRes?.error) {
           window.location.href = "/";
        } else {
           setStep("login");
        }
      }
    } catch (err: any) {
      showMsg("error", err.response?.data?.message || "Failed to reset password");
    }
    setIsLoading(false);
  }

  // === التصميم (UI) ===
  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gray-50">
      <h1 className="text-2xl font-bold mb-4 text-purple-600">
        {step === "login" ? "Login Now" : "Reset Password"}
      </h1>

      <Card className="p-6 w-full max-w-sm shadow-md bg-white">
        
        {/* منطقة الرسائل */}
        {message.text && (
          <div className={`p-2 mb-4 text-sm rounded text-center font-medium ${message.type === 'error' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
            {message.text}
          </div>
        )}

        {/* 1. Login Form */}
        {step === "login" && (
          <form onSubmit={loginForm.handleSubmit(handleLogin)} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input {...loginForm.register("email")} type="email" placeholder="name@example.com" className="w-full p-2 border rounded focus:outline-purple-500" />
              {loginForm.formState.errors.email && <span className="text-xs text-red-500">{loginForm.formState.errors.email.message}</span>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <input {...loginForm.register("password")} type="password" placeholder="******" className="w-full p-2 border rounded focus:outline-purple-500" />
              {loginForm.formState.errors.password && <span className="text-xs text-red-500">{loginForm.formState.errors.password.message}</span>}
            </div>
            
            <button type="button" onClick={() => setStep("requestEmail")} className="text-sm text-blue-500 self-end hover:underline">Forgot Password?</button>
            
            <button disabled={isLoading} type="submit" className="bg-purple-600 text-white p-2 rounded hover:bg-purple-700 disabled:opacity-50 transition-colors">
              {isLoading ? <Loader className="animate-spin mx-auto w-5 h-5" /> : "Login"}
            </button>
            <p className="text-sm text-center">Don't have an account? <Link href="/signup" className="text-blue-500 underline">Sign Up</Link></p>
          </form>
        )}

        {/* 2. Request Email Form */}
        {step === "requestEmail" && (
          <form onSubmit={emailForm.handleSubmit(handleSendEmail)} className="flex flex-col gap-4">
            <p className="text-sm text-gray-600 text-center">Enter your email to receive a verification code.</p>
            <div>
               <input {...emailForm.register("email")} type="email" placeholder="Email" className="w-full p-2 border rounded focus:outline-purple-500" />
               {emailForm.formState.errors.email && <span className="text-xs text-red-500">{emailForm.formState.errors.email.message}</span>}
            </div>
            <button disabled={isLoading} type="submit" className="bg-purple-600 text-white p-2 rounded hover:bg-purple-700 disabled:opacity-50 transition-colors">
              {isLoading ? <Loader className="animate-spin mx-auto w-5 h-5" /> : "Send Code"}
            </button>
            <button type="button" onClick={() => setStep("login")} className="text-sm text-gray-500 text-center hover:underline">Back to Login</button>
          </form>
        )}

        {/* 3. Verify Code Form */}
        {step === "verifyCode" && (
          <form onSubmit={codeForm.handleSubmit(handleVerifyCode)} className="flex flex-col gap-4">
            <p className="text-sm text-gray-600 text-center">Enter the 6-digit code sent to <br/><span className="font-semibold text-purple-600">{resetEmail}</span></p>
            <div>
              <input {...codeForm.register("resetCode")} type="text" maxLength={6} placeholder="123456" className="w-full p-2 border rounded text-center tracking-widest text-lg focus:outline-purple-500" />
              {codeForm.formState.errors.resetCode && <span className="text-xs text-red-500 block text-center">{codeForm.formState.errors.resetCode.message}</span>}
            </div>
            <button disabled={isLoading} type="submit" className="bg-purple-600 text-white p-2 rounded hover:bg-purple-700 disabled:opacity-50 transition-colors">
              {isLoading ? <Loader className="animate-spin mx-auto w-5 h-5" /> : "Verify Code"}
            </button>
            <button type="button" onClick={() => setStep("login")} className="text-sm text-gray-500 text-center hover:underline">Cancel</button>
          </form>
        )}

        {/* 4. New Password Form */}
        {step === "resetPassword" && (
          <form onSubmit={passwordForm.handleSubmit(handleResetPassword)} className="flex flex-col gap-4">
             <p className="text-sm text-gray-600 text-center">Create a new password.</p>
            <div>
              <label className="block text-sm font-medium mb-1">New Password</label>
              <input {...passwordForm.register("newPassword")} type="password" placeholder="New Password" className="w-full p-2 border rounded focus:outline-purple-500" />
              {passwordForm.formState.errors.newPassword && <span className="text-xs text-red-500">{passwordForm.formState.errors.newPassword.message}</span>}
            </div>
            <button disabled={isLoading} type="submit" className="bg-purple-600 text-white p-2 rounded hover:bg-purple-700 disabled:opacity-50 transition-colors">
              {isLoading ? <Loader className="animate-spin mx-auto w-5 h-5" /> : "Reset & Login"}
            </button>
          </form>
        )}

      </Card>
    </div>
  );
}