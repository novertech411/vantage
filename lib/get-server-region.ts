import { cookies, headers } from 'next/headers'
import { REGION_COOKIE, resolveRegion, type Region } from './region-media'

export async function getServerRegion(): Promise<Region> {
  const headerList = await headers()
  const headerRegion = headerList.get('x-ee-region')
  if (headerRegion === 'af' || headerRegion === 'global') {
    return headerRegion
  }

  const cookieStore = await cookies()
  const cookieRegion = cookieStore.get(REGION_COOKIE)?.value
  if (cookieRegion === 'af' || cookieRegion === 'global') {
    return cookieRegion
  }

  return resolveRegion(headerList.get('x-vercel-ip-continent'))
}
