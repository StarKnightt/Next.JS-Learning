import type { ContentBlock } from "../content";

export const content: ContentBlock[] = [
  { type: "heading", content: "Proxy: Intercept Every Request", level: 2 },
  {
    type: "text",
    content:
      "Proxy runs BEFORE your route handles the request. It's perfect for sending logged-out users to the login page early, redirects, A/B testing, country-based routing, and changing request or response headers. You might know it by its old name: Middleware.",
  },
  {
    type: "callout",
    calloutType: "warning",
    title: "Middleware was renamed to Proxy in Next.js 16",
    content:
      "Since Next.js 16.0, the middleware.ts file is deprecated and renamed to proxy.ts, and the exported function is called proxy instead of middleware. Proxy runs on the Node.js runtime, and you can't change that: setting a runtime option in proxy.ts throws an error.\n\nMigrating an older app? One command renames the file and the function for you:\nnpx @next/codemod@canary middleware-to-proxy .",
  },
  { type: "heading", content: "Creating a Proxy", level: 3 },
  {
    type: "code",
    code: `// src/proxy.ts (next to your app/ folder, NOT inside it)
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
// Is there a session cookie? Quick check only: it could be fake.
// Use your auth library's own cookie name here.
const token = request.cookies.get("session-token");

// Send logged-out visitors to /login early
if (request.nextUrl.pathname.startsWith("/dashboard")) {
  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
}

// Add custom headers
const response = NextResponse.next();
response.headers.set("x-custom-header", "hello");
return response;
}

// Only run proxy on these paths
export const config = {
matcher: ["/dashboard/:path*", "/api/:path*"],
};`,
    filename: "src/proxy.ts",
    language: "tsx",
    highlight: [1, 5, 11, 12, 13, 24, 25],
  },
  {
    type: "callout",
    calloutType: "warning",
    title: "File location matters",
    content:
      "proxy.ts goes in the project root, or inside src/ if you use one, at the same level as your app/ folder. NOT inside app/. In the wrong place, it simply won't run.\n• Export one function, named proxy (or as the default export)\n• matcher values must be constants, because Next.js reads them at build time",
  },
  { type: "heading", content: "Common Proxy Patterns", level: 2 },
  {
    type: "code",
    code: `import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
const { pathname } = request.nextUrl;

// 1. Redirect old URLs
if (pathname === "/old-blog") {
  return NextResponse.redirect(new URL("/blog", request.url));
}

// 2. Rewrite (URL stays same, content changes)
if (pathname === "/docs") {
  return NextResponse.rewrite(new URL("/docs/introduction", request.url));
}

// 3. Country-based routing
// request.geo was removed in Next.js 15. On Vercel, read the
// country from the x-vercel-ip-country header instead.
const country = request.headers.get("x-vercel-ip-country") ?? "US";
if (country === "IN" && !pathname.startsWith("/in")) {
  return NextResponse.redirect(new URL(\`/in\${pathname}\`, request.url));
}

// 4. Rate limiting headers
const response = NextResponse.next();
response.headers.set("X-RateLimit-Remaining", "99");
return response;
}

export const config = {
matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};`,
    filename: "src/proxy.ts",
    language: "tsx",
    highlight: [19, 20, 21],
  },
  {
    type: "callout",
    calloutType: "tip",
    title: "Keep proxy lean",
    content:
      "Proxy runs on EVERY matched request. Keep it fast.\n• Don't do database queries here\n• Don't do heavy computation\n• Use it for quick checks: is there a cookie? redirect? rewrite?\n• Proxy can redirect logged-out users, but the real auth check belongs next to your data, never only here",
  },
  {
    type: "comparison",
    columns: ["", "Middleware (before 16)", "Proxy (16+)"],
    items: [
      { label: "File name", left: "middleware.ts (deprecated)", right: "proxy.ts" },
      { label: "Function", left: "export function middleware()", right: "export function proxy()" },
      { label: "Runtime", left: "Edge by default", right: "Node.js (not configurable)" },
      { label: "Matching", left: "export const config = { matcher }", right: "Same, unchanged" },
    ],
  },
  {
    type: "video",
    title: "Watch and Learn",
    videos: [
      { id: "t1KTTZbqCm0", title: "Middleware in Next.js (same ideas, now called Proxy)", channel: "Codevolution" },
      { id: "sIVL4JMqRfc", title: "Middleware & Self-Hosting", channel: "Lee Robinson" },
    ],
  },
];
