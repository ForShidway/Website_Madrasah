import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";
import { getPpdbStatus } from "@/src/lib/ppdb-status";


export default withAuth(
  async function middleware(req) {
    const _headers = new Headers(req.headers);
    const ppdbStatus = await getPpdbStatus();
    const isPpdbClosed = ppdbStatus.status === 'DITUTUP';

    const path = req.nextUrl.pathname;
    const protectedPpdbPaths = ['/calonsiswa', '/logincalon', '/register'];
    const isAccessingPpdbRoute = protectedPpdbPaths.some(p => path.startsWith(p));

    // BLOKIR JIKA PPDB DITUTUP
    if (isPpdbClosed && isAccessingPpdbRoute) {
      console.log(`[Middleware]: PPDB DITUTUP - Blocking access to ${path}`);
      return NextResponse.redirect(new URL('/guest/ppdb', req.url));
    }

    // LOGIKA REDIRECT BERDASARKAN ROLE
    const token = req.nextauth.token;

    if (path === '/') {
      if (token?.role === 'ADMIN') {
        return NextResponse.redirect(new URL('/admin/dashboard', req.url));
      }
      if (token?.role === 'CALONSISWA' && !isPpdbClosed) {
        return NextResponse.redirect(new URL('/calonsiswa/dashboard', req.url));
      }
    }

    if (path.startsWith('/calonsiswa')) {
      if (token?.role === 'ADMIN' || token?.role === 'PANITIAPPDB') {
        const redirectUrl = token.role === 'ADMIN' ? '/admin/dashboard' : '/panitiappdb/dashboard';
        return NextResponse.redirect(new URL(redirectUrl, req.url));
      }
    }

    if (path.startsWith('/admin')) {
      if (token?.role === 'CALONSISWA' || token?.role === 'PANITIAPPDB') {
        const redirectUrl = token.role === 'CALONSISWA' ? '/calonsiswa/dashboard' : '/panitiappdb/dashboard';
        return NextResponse.redirect(new URL(redirectUrl, req.url));
      }
    }
    
    if (path.startsWith('/panitiappdb')) {
      if (token?.role === 'CALONSISWA') {
        return NextResponse.redirect(new URL('/calonsiswa/dashboard', req.url));
      }
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl;
        
        if (
          pathname === '/' ||
          pathname.startsWith('/register') || 
          pathname.startsWith('/logincalon')
        ) {
          return true;
        }

        return !!token;
      },
    },
  }
);

export const config = {
  matcher: [
    '/admin/:path*',
    '/calonsiswa/:path*',
    '/panitiappdb/:path*',
    '/register',
    '/logincalon',
    '/', 
  ]
};