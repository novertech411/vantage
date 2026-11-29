import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { REGION_COOKIE, resolveRegion, type Region } from '@/lib/region-media'

export function middleware(request: NextRequest) {
  const queryRegion = request.nextUrl.searchParams.get('region')
  let region: Region | null = null

  if (queryRegion === 'af' || queryRegion === 'global') {
    region = queryRegion
  } else {
    const cookieRegion = request.cookies.get(REGION_COOKIE)?.value
    if (cookieRegion === 'af' || cookieRegion === 'global') {
      region = cookieRegion
    } else {
      region = resolveRegion(request.headers.get('x-vercel-ip-continent'))
    }
  }

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-ee-region', region)

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  })

  if (queryRegion === 'af' || queryRegion === 'global') {
    response.cookies.set(REGION_COOKIE, region, { path: '/' })
  }

  return response
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|img/|video/).*)'],
}
