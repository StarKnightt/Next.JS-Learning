// One place for the Next.js version this guide is written against and the
// date the content was last reviewed. Update both whenever chapters are
// refreshed for a new release.
export const NEXT_VERSION = "16.5.3";
export const LAST_UPDATED = "2026-12-31";

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export interface Release {
  version: string;
  date: string; // npm publish date (UTC)
  summary: string;
  highlights: { text: string; chapter?: string; experimental?: boolean }[];
  notes?: string;
}

// Newest first. Dates are the npm publish dates.
export const releases: Release[] = [
  {
    version: "16.5.3",
    date: "2026-12-17",
    summary: "Small bug-fix release. Includes the 16.5.2 security fixes. This guide runs on it.",
    notes: "https://github.com/vercel/next.js/releases/tag/v16.5.3",
    highlights: [],
  },
  {
    version: "16.5.2",
    date: "2026-12-15",
    summary: "Security release: 5 high and 3 moderate issues fixed. On 16.0 to 16.5.1? Upgrade now. On 15.x, go to 15.5.31. Versions 13 and 14 are affected too, so move to a supported one.",
    notes: "https://nextjs.org/blog/december-2026-security-release",
    highlights: [
      { text: "On Vercel, some Server Action redirect chains could leak platform credentials", chapter: "deployment" },
      { text: "On self-hosted apps, streaming Route Handlers without a HEAD export could be crashed from outside", chapter: "deployment" },
      { text: "On self-hosted apps, image optimization could be crashed with a crafted image", chapter: "deployment" },
      { text: "Proxy bypasses now count as bugs, not vulnerabilities: do your real auth checks next to the data", chapter: "authentication" },
    ],
  },
  {
    version: "16.5.1",
    date: "2026-12-07",
    summary: "Small bug-fix release, mostly for Go routes and docs.",
    notes: "https://github.com/vercel/next.js/releases/tag/v16.5.1",
    highlights: [],
  },
  {
    version: "16.5",
    date: "2026-12-02",
    summary: "Faster builds and smarter caching.",
    notes: "https://nextjs.org/blog/next-16-5",
    highlights: [
      { text: "Turbopack cold compiles ~4x faster than 16.4 (Vercel's benchmark), with less memory", chapter: "getting-started" },
      { text: "'use cache: remote' entries are reused across deployments", chapter: "data-fetching" },
      { text: "Bundle analyzer built in: next build --analyze", chapter: "performance" },
      { text: "Turbopack disk cache cleans itself up by default", chapter: "getting-started" },
      { text: "<Link prefetch=\"navigation\"> for per-link prefetching", chapter: "components" },
      { text: "next upgrade --ci opens upgrade pull requests for you", chapter: "deployment" },
      { text: "Request Insights in dev tools", chapter: "performance", experimental: true },
      { text: "Route Handlers written in Go (route.go)", chapter: "api-routes", experimental: true },
    ],
  },
  {
    version: "16.4",
    date: "2026-10-06",
    summary: "Cache Components become the recommended model.",
    notes: "https://nextjs.org/blog/next-16-4",
    highlights: [
      { text: "Cache Components on by default in new apps, and planned as the default in Next.js 17", chapter: "advanced-patterns" },
      { text: "ensureStatic route config fails the build if a page turns dynamic", chapter: "advanced-patterns" },
      { text: "navigation() and prefetch() from next/cache control what gets prefetched", chapter: "components" },
      { text: "next upgrade --agent lets a coding agent upgrade your app" , chapter: "deployment" },
      { text: "React 19.3: stable View Transitions and Fragment Refs" },
      { text: "Turbopack disk cache 20-25% smaller" },
    ],
  },
  {
    version: "16.3",
    date: "2026-08-03",
    summary: "Instant navigations.",
    notes: "https://nextjs.org/blog/next-16-3",
    highlights: [
      { text: "Instant Navigations with cacheComponents + partialPrefetching", chapter: "advanced-patterns" },
      { text: "Rust-based React Compiler", experimental: true },
    ],
  },
  {
    version: "16.0",
    date: "2025-10-22",
    summary: "The big one: new defaults for the App Router.",
    notes: "https://nextjs.org/blog/next-16",
    highlights: [
      { text: "Turbopack is the default bundler for dev and build", chapter: "getting-started" },
      { text: "middleware.ts renamed to proxy.ts, running on Node.js", chapter: "middleware" },
      { text: "Cache Components and the 'use cache' directive", chapter: "data-fetching" },
    ],
  },
];
