// Example Next.js middleware for global auth and error handling
import { NextResponse } from 'next/server';

export function middleware(req) {
  // You can add global logic here if needed
  return NextResponse.next();
}
