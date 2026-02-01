import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Redirect /blog to / (Home now includes blog listing)
  if (pathname === '/blog' || pathname.startsWith('/blog/page/')) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  // Redirect /series to / (Series removed)
  if (pathname === '/series' || pathname.startsWith('/series/')) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  // Redirect /categories to / (Categories now in sidebar)
  if (pathname === '/categories') {
    return NextResponse.redirect(new URL('/', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
