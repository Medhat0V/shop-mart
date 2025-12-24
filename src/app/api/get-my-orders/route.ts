import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { decode } from "next-auth/jwt";

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        // 1. جلب التوكين من الكوكيز مباشرة داخل السيرفر
        const cookieStore = await cookies();
        const sessionToken = cookieStore.get("next-auth.session-token")?.value;

        if (!sessionToken) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        // 2. فك التشفير للحصول على التوكين الخاص بـ RouteMisr
        const decoded = await decode({
            token: sessionToken,
            secret: process.env.NEXTAUTH_SECRET!,
        });

        const apiToken = decoded?.token as string;

        if (!apiToken) {
            return NextResponse.json({ message: 'Invalid Token' }, { status: 401 });
        }

        // 3. نطلب البيانات من RouteMisr باستخدام التوكين اللي جبناه
        const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders`, {
            headers: { 'token': apiToken },
            cache: 'no-store'
        });

        const data = await res.json();
        
        // لو الـ API رجع مصفوفة مباشرة أو داتا داخلها
        const orders = Array.isArray(data) ? data : data.data || [];

        return NextResponse.json({ orders }, {
            headers: { 'Cache-Control': 'no-store, max-age=0' }
        });

    } catch (error) {
        console.error("API Error:", error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}