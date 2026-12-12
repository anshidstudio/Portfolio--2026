// FILE PURPOSE: Applies request-level security headers using the Next.js proxy convention.
import { NextResponse } from 'next/server'

// "proxy.ts" replaces "middleware.ts" since Next.js 16
export function proxy() {
  const response = NextResponse.next()
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set('X-Frame-Options', 'DENY')
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  return response
}

export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'] }
