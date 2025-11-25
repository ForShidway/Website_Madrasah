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

    // Jika ADMIN, PANITIAPPDB, atau CALONSISWA mencoba akses root ('/') setelah login,
    // arahkan mereka ke dashboard masing-masing.
    if (path === '/') {
        if (token?.role === 'ADMIN') {
            return NextResponse.redirect(new URL('/admin/dashboard', req.url));
        }
        if (token?.role === 'PANITIAPPDB') {
            console.log('➡️ PANITIAPPDB login, redirect ke /panitiappdb/dashboard');
            return NextResponse.redirect(new URL('/panitiappdb/dashboard', req.url));
        }
        if (token?.role === 'CALONSISWA') {
            return NextResponse.redirect(new URL('/calonsiswa/data-siswa', req.url));
        }
    }


    // Jika ADMIN atau PANITIAPPDB akses path yang dimulai dengan /calonsiswa
    if (path.startsWith('/calonsiswa')) {
      if (token?.role === 'ADMIN') {
        console.log('⚠️ Admin mencoba akses halaman calonsiswa, redirect ke /admin/dashboard');
        return NextResponse.redirect(new URL('/admin/dashboard', req.url));
      }
      if (token?.role === 'PANITIAPPDB') {
        console.log('⚠️ Panitia PPDB mencoba akses halaman calonsiswa, redirect ke /panitiappdb/dashboard');
        return NextResponse.redirect(new URL('/panitiappdb/dashboard', req.url));
      }
    }

    // Jika CALONSISWA atau PANITIAPPDB akses path yang dimulai dengan /admin
    if (path.startsWith('/admin')) {
      if (token?.role === 'CALONSISWA') {
        console.log('⚠️ Calonsiswa mencoba akses halaman admin, redirect ke /calonsiswa/data-siswa');
        return NextResponse.redirect(new URL('/calonsiswa/data-siswa', req.url));
      }
      if (token?.role === 'PANITIAPPDB') {
        console.log('⚠️ Panitia PPDB mencoba akses halaman admin, redirect ke /panitiappdb/dashboard');
        return NextResponse.redirect(new URL('/panitiappdb/dashboard', req.url));
      }
    }
    
    // Blok tambahan: Jika CALONSISWA atau ADMIN akses path yang dimulai dengan /panitiappdb
    if (path.startsWith('/panitiappdb')) {
      if (token?.role === 'CALONSISWA') {
        console.log('⚠️ Calonsiswa mencoba akses halaman Panitia PPDB, redirect ke /calonsiswa/data-siswa');
        return NextResponse.redirect(new URL('/calonsiswa/data-siswa', req.url));
      }
      if (token?.role === 'ADMIN') {
        // ADMIN biasanya punya akses penuh, tapi jika ingin diarahkan ke dashboard sendiri:
        // console.log('⚠️ Admin mencoba akses halaman Panitia PPDB, redirect ke /admin/dashboard');
        // return NextResponse.redirect(new URL('/admin/dashboard', req.url));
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

// ===== PROTECTED ROUTES DENGAN PENAMBAHAN /panitiappdb =====
export const config = {
  matcher: [
    '/admin/:path*',
    '/calonsiswa/:path*',
    // Pastikan path /panitiappdb juga diproteksi oleh middleware
    '/panitiappdb/:path*', 
    // Opsional: Jika Anda ingin agar root path '/' juga melalui middleware
    // '/', 
  ]
};