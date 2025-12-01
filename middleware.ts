// middleware.ts
import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

// ✅ SIMPLE IN-MEMORY CACHE (bisa diganti Redis untuk production)
let cachedPpdbStatus: { status: 'DIBUKA' | 'DITUTUP', timestamp: number } | null = null;
const CACHE_TTL = 30000; // 30 detik cache

async function getPpdbStatus(): Promise<boolean> {
  // Cek cache dulu
  if (cachedPpdbStatus && Date.now() - cachedPpdbStatus.timestamp < CACHE_TTL) {
    console.log('[Middleware]: Menggunakan cached status:', cachedPpdbStatus.status);
    return cachedPpdbStatus.status === 'DITUTUP';
  }

  // Jika cache expired, fetch dari API
  try {
    console.log('[Middleware]: Cache expired, fetching fresh status...');
    const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 detik timeout

    const response = await fetch(`${baseUrl}/api/ppdb-settings`, {
      method: 'GET',
      signal: controller.signal,
      headers: { 'Content-Type': 'application/json' },
    });

    clearTimeout(timeoutId);

    if (response.ok) {
      const data = await response.json();
      
      // Update cache
      cachedPpdbStatus = {
        status: data.status,
        timestamp: Date.now()
      };
      
      console.log('[Middleware]: Status updated:', data.status);
      return data.status === 'DITUTUP';
    }
  } catch (error) {
    console.error('[Middleware]: Error fetching status:', error);
  }

  // Fallback: jika error, gunakan cache lama atau default
  if (cachedPpdbStatus) {
    console.log('[Middleware]: Using stale cache due to error');
    return cachedPpdbStatus.status === 'DITUTUP';
  }

  console.log('[Middleware]: No cache available, defaulting to DITUTUP');
  return true; // Default safe: anggap ditutup
}

export default withAuth(
  async function middleware(req) {
    const _headers = new Headers(req.headers);
    const isPpdbClosed = await getPpdbStatus();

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
      if (token?.role === 'PANITIAPPDB') {
        return NextResponse.redirect(new URL('/panitiappdb/dashboard', req.url));
      }
      if (token?.role === 'CALONSISWA') {
        return NextResponse.redirect(new URL('/calonsiswa/data-siswa', req.url));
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
        const redirectUrl = token.role === 'CALONSISWA' ? '/calonsiswa/data-siswa' : '/panitiappdb/dashboard';
        return NextResponse.redirect(new URL(redirectUrl, req.url));
      }
    }
    
    if (path.startsWith('/panitiappdb')) {
      if (token?.role === 'CALONSISWA') {
        return NextResponse.redirect(new URL('/calonsiswa/data-siswa', req.url));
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