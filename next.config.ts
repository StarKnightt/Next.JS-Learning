import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Instant Navigations (added in Next.js 16.3): explicit client-side caching
  // and partial prefetching for SPA-like navigation speed.
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
