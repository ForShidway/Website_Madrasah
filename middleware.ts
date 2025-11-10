// middleware.ts
import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const path = req.nextUrl.pathname;

    console.log('🛡️ Middleware - Path:', path);
    console.log('👤 User role:', token?.role);

    // ===== REDIRECT BERDASARKAN ROLE =====
    
    // Jika ADMIN/PANITIAPPDB akses /calonsiswa → redirect ke /admin
    if (path.startsWith('/calonsiswa')) {
      if (token?.role === 'ADMIN' || token?.role === 'PANITIAPPDB') {
        console.log('⚠️ Admin mencoba akses halaman calonsiswa, redirect ke /admin');
        return NextResponse.redirect(new URL('/admin/dashboard', req.url));
      }
    }

    // Jika CALONSISWA akses /admin → redirect ke /calonsiswa
    if (path.startsWith('/admin')) {
      if (token?.role === 'CALONSISWA') {
        console.log('⚠️ Calonsiswa mencoba akses halaman admin, redirect ke /calonsiswa');
        return NextResponse.redirect(new URL('/calonsiswa/data-siswa', req.url));
      }
    }

    // Allow request
    return NextResponse.next();
  },
  {
    callbacks: {
      // Hanya izinkan user yang sudah login
      authorized: ({ token }) => !!token,
    },
  }
);

// ===== PROTECTED ROUTES =====
export const config = {
  matcher: [
    '/admin/:path*',
    '/calonsiswa/:path*',
  ]
};