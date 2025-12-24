// import { decode } from "next-auth/jwt";
// import { cookies } from "next/headers";

// export async function getServerAuth() {
//   const sessionToken =
//     cookies().get("next-auth.session-token")?.value ||
//     cookies().get("__Secure-next-auth.session-token")?.value;

//   if (!sessionToken) return null;

//   const decoded: any = await decode({
//     token: sessionToken,
//     secret: process.env.NEXTAUTH_SECRET!,
//   });

//   if (!decoded?.id) return null;

//   return {
//     userId: decoded.id,
//     token: decoded.token, // token الخاص بـ RouteMisr
//   };
// }
