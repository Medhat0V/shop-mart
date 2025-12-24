// 📁 src/app/Helpers/clientAuth.ts
export function getClientToken() {
  if (typeof window !== "undefined") {
    // بيحاول يجيب التوكن من اللوكال استوريج
    const token = localStorage.getItem("userToken");
    
    // لو ملقاش توكن، بنطبع تحذير في الكونسول عشان تعرف المشكلة فين
    if (!token) {
        console.warn("⚠️ Warning: No 'userToken' found in localStorage. Please Login again.");
    }
    return token;
  }
  return null;
}