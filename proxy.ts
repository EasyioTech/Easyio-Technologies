import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { isValidSession, SESSION_COOKIE } from '@/lib/auth';

export function proxy(request: NextRequest) {
  const host = request.headers.get('host') || '';
  // Canonical redirect: force non-www to prevent duplicate indexation in Google Search Console
  if (host.startsWith('www.')) {
    const newHost = host.replace(/^www\./, '');
    const url = new URL(request.nextUrl.pathname + request.nextUrl.search, `https://${newHost}`);
    return NextResponse.redirect(url, 301);
  }

  const { pathname } = request.nextUrl;
  if (pathname === '/dashboard' || pathname.startsWith('/dashboard/')) {
    const admin = isValidSession(request.cookies.get(SESSION_COOKIE)?.value);
    const gated = admin ? NextResponse.next() : NextResponse.redirect(new URL('/login', request.url));
    gated.headers.set('X-Robots-Tag', 'noindex, nofollow');
    gated.headers.set('Cache-Control', 'private, no-store');
    return gated;
  }

  const response = NextResponse.next();
  const isDev = process.env.NODE_ENV === 'development';

  // Disable caching in dev mode (see changes immediately)
  if (isDev) {
    response.headers.set('Cache-Control', 'no-cache, no-store, must-revalidate');
    response.headers.set('Pragma', 'no-cache');
    response.headers.set('Expires', '0');
    return response;
  }

  // Production: aggressive caching for performance

  // Public pages - cache for 1 hour, can be revalidated on-demand
  if (
    request.nextUrl.pathname === '/' ||
    request.nextUrl.pathname.startsWith('/blog') ||
    request.nextUrl.pathname.startsWith('/case-studies')
  ) {
    response.headers.set('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  }

  // API routes - shorter cache
  if (request.nextUrl.pathname.startsWith('/api')) {
    response.headers.set('Cache-Control', 'private, no-store');
    response.headers.set('X-Robots-Tag', 'noindex');
  }

  // Static assets via public folder
  if (
    request.nextUrl.pathname.startsWith('/public') ||
    /\.(js|css|woff|woff2|ttf|eot|svg|png|jpg|jpeg|gif|webp)$/.test(request.nextUrl.pathname)
  ) {
    response.headers.set('Cache-Control', 'public, max-age=604800, stale-while-revalidate=86400');
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
