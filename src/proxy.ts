import { NextRequest, NextResponse } from 'next/server';
import { jwtDecode } from 'jwt-decode';

// Manual JWT decode function (no external dependency)
function decodeJwt(token: string): any {
  try {
    const payload = token.split('.')[1];
    const decoded = Buffer.from(payload, 'base64').toString('utf8');
    return JSON.parse(decoded);
  } catch {
    return null;
  }
}

export function proxy(req: NextRequest) {
  const token = req.cookies.get('token')?.value;
  if (!token) {
    if (req.nextUrl.pathname.startsWith('/admin')) {
      return NextResponse.redirect(new URL('/login?redirect=' + req.nextUrl.pathname, req.url));
    }
    if (req.nextUrl.pathname.startsWith('/user')) {
      return NextResponse.redirect(new URL('/login?redirect=' + req.nextUrl.pathname, req.url));
    }
  } else {
    try {
      const decoded: any = jwtDecode(token);
      const exp = decoded.exp * 1000;
      const now = Date.now();
      if (exp - now < 5 * 60 * 1000) {
        // Optionally trigger silent refresh here
        // If refresh fails, redirect to login
        return NextResponse.redirect(new URL('/login?redirect=' + req.nextUrl.pathname, req.url));
      }
    } catch {
      return NextResponse.redirect(new URL('/login?redirect=' + req.nextUrl.pathname, req.url));
    }
  }
  return NextResponse.next();
}
