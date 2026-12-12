
// FILE PURPOSE: Next.js configuration, including enabled framework features and remote image settings.
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true, // 'use cache' + partial prerendering
  partialPrefetching: true, // prefetch a reusable shell for each route
  reactCompiler: true, // automatic memoisation
  images: {
    // Remote host for the placeholder images. Remove once you use files from /public.
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.magicpatterns.com' }],
  },
}

export default nextConfig