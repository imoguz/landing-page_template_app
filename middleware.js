import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';

const ADMIN_SLUG = 'ctrl-panel-io7778';
const PUBLIC_ROUTES = ['/auth/login', '/auth/forgot-password'];

// Hosts that should serve the root app without subdomain -> slug rewrite
const PLATFORM_HOSTS = new Set([
  'alteridevps1.alteride.net',
  'alteride.net',
  'www.alteride.net',
  'localhost',
  '127.0.0.1',
  '::1',
]);

export function middleware(request) {
  const { pathname, hostname } = request.nextUrl;
  const accessToken = request.cookies.get('accessToken')?.value;

  // Normalize host (remove port, drop leading www.)
  const cleanHost = hostname.replace(/:\d+$/, '').replace(/^www\./, '');

  // 1) Domain-based routing
  const routed = handleDomainRouting(request, cleanHost, pathname);
  if (routed) return routed;

  // 2) Auth protection
  return handleAuthProtection(request, pathname, accessToken);
}

function handleDomainRouting(request, hostname, pathname) {
  // Admin domain takes precedence (e.g., admin.example.com)
  if (hostname.startsWith('admin.')) {
    return NextResponse.rewrite(new URL(`/${ADMIN_SLUG}`, request.url));
  }

  // Platform hosts: serve the root app as-is (no slug rewrite)
  if (PLATFORM_HOSTS.has(hostname)) {
    return null;
  }

  // Otherwise: multi-tenant subdomain -> "/{slug}"
  const slug = hostname.split('.')[0];
  if (slug && slug.length > 0) {
    return NextResponse.rewrite(new URL(`/${slug}`, request.url));
  }

  return null;
}

function handleAuthProtection(request, pathname, accessToken) {
  const isAuth = Boolean(accessToken && verifyToken(accessToken));
  const isAdminRoute = pathname.startsWith(`/${ADMIN_SLUG}`);
  const isPublicRoute = PUBLIC_ROUTES.some((route) =>
    pathname.startsWith(route)
  );

  // If authed and hitting a public auth page, send to admin dashboard
  if (isAuth && isPublicRoute) {
    return NextResponse.redirect(
      new URL(`/${ADMIN_SLUG}/dashboard`, request.url)
    );
  }

  // If not authed and hitting a protected admin route, send to login with redirect
  if (!isAuth && isAdminRoute && !isPublicRoute) {
    const loginUrl = new URL('/auth/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|webm)$).*)',
  ],
};
