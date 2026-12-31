import type { ContentBlock } from "../content";

export const content: ContentBlock[] = [
  { type: "heading", content: "Data Fetching in the App Router", level: 2 },
  {
    type: "text",
    content:
      "Forget getServerSideProps and getStaticProps. Those are Pages Router (old). In the App Router, you just... fetch data. In your component. Because Server Components can be async.",
  },
  { type: "heading", content: "Basic Fetching", level: 3 },
  {
    type: "code",
    code: `// src/app/posts/page.tsx
// This component runs on the server, fetch happens server-side

interface Post {
id: number;
title: string;
body: string;
}

export default async function PostsPage() {
const res = await fetch("https://jsonplaceholder.typicode.com/posts");
const posts: Post[] = await res.json();

return (
  <ul>
    {posts.map((post) => (
      <li key={post.id}>
        <h2>{post.title}</h2>
        <p>{post.body}</p>
      </li>
    ))}
  </ul>
);
}`,
    filename: "src/app/posts/page.tsx",
    language: "tsx",
    highlight: [10, 11, 12],
  },
  {
    type: "callout",
    calloutType: "info",
    title: "No useEffect needed",
    content:
      "In Server Components, you just await your data directly. No loading states to manage, no useEffect + useState dance. The component waits for data, renders HTML, and sends it to the client. Clean.",
  },
  { type: "heading", content: "Caching Behavior", level: 2 },
  {
    type: "text",
    content:
      "Next.js 15 changed the caching defaults. Fetch requests are NOT cached by default anymore (they were in v14). You now opt-in to caching:",
  },
  {
    type: "code",
    code: `// No caching (default in Next.js 15)
const data = await fetch("https://api.example.com/data");

// Cache indefinitely (like static generation)
const data = await fetch("https://api.example.com/data", {
cache: "force-cache",
});

// Revalidate every 60 seconds
const data = await fetch("https://api.example.com/data", {
next: { revalidate: 60 },
});

// Revalidate based on tags (for on-demand revalidation)
const data = await fetch("https://api.example.com/posts", {
next: { tags: ["posts"] },
});`,
    filename: "Caching strategies",
    language: "tsx",
    highlight: [1, 5, 10, 15],
  },
  { type: "heading", content: "Streaming with Suspense", level: 2 },
  {
    type: "text",
    content:
      "Don't want the entire page to wait for slow data? Use Suspense to stream parts independently:",
  },
  {
    type: "code",
    code: `import { Suspense } from "react";

export default function DashboardPage() {
return (
  <div>
    <h1>Dashboard</h1>
    
    {/* This loads instantly */}
    <WelcomeMessage />
    
    {/* This streams in when ready */}
    <Suspense fallback={<p>Loading stats...</p>}>
      <SlowStats />
    </Suspense>
    
    {/* This streams independently */}
    <Suspense fallback={<p>Loading feed...</p>}>
      <ActivityFeed />
    </Suspense>
  </div>
);
}

async function SlowStats() {
const stats = await fetch("https://api.example.com/stats");
// ... render stats
}`,
    filename: "src/app/dashboard/page.tsx",
    language: "tsx",
    highlight: [12, 13, 14, 17, 18, 19],
  },
  {
    type: "callout",
    calloutType: "tip",
    title: "Streaming is a superpower",
    content:
      "With Suspense, the page shell renders immediately, then each section pops in as its data arrives.\n• Users see content faster\n• Slow APIs don't block the entire page\n• Each section loads independently\nUse this everywhere.",
  },
  { type: "heading", content: "The 'use cache' Directive (Next.js 16)", level: 2 },
  {
    type: "text",
    content:
      "Next.js 16 introduces the 'use cache' directive. Instead of configuring caching per-fetch, you can mark entire functions or components as cacheable. It needs cacheComponents: true in next.config.ts (on by default in new apps since 16.4):",
  },
  {
    type: "code",
    code: `// Cache an entire async function
async function getProducts() {
"use cache";
const res = await fetch("https://api.example.com/products");
return res.json();
}

// Cache a component
async function ProductList() {
"use cache";
const products = await getProducts();
return (
  <ul>
    {products.map((p) => <li key={p.id}>{p.name}</li>)}
  </ul>
);
}`,
    filename: "use cache example",
    language: "tsx",
    highlight: [3, 10],
  },
  {
    type: "callout",
    calloutType: "tip",
    title: "use cache vs fetch options",
    content:
      "The 'use cache' directive caches the entire function result, not just individual fetch calls.\n• Simpler than per-fetch config\n• Pair with cacheLife() for expiration control\n• Pair with cacheTag() for on-demand revalidation",
  },
  {
    type: "code",
    code: `import { cacheLife, cacheTag } from "next/cache";

async function getProjects() {
"use cache";
cacheLife("hours");          // how long it stays fresh
cacheTag("projects");        // a label you can expire later
// Same list for everyone, so it's safe to share
return db.project.findMany();
}`,
    filename: "cacheLife + cacheTag",
    language: "tsx",
    highlight: [5, 6],
  },
  { type: "heading", content: "Expiring Cache: updateTag vs revalidateTag", level: 3 },
  {
    type: "text",
    content:
      "When data changes, expire the tag. Use updateTag in a Server Action when the user must see their own change right away (the next request waits for fresh data). Use revalidateTag with the 'max' profile when serving slightly stale data while it refreshes in the background is fine.",
  },
  {
    type: "code",
    code: `"use server";
import { updateTag, revalidateTag } from "next/cache";

export async function createProject(formData: FormData) {
await db.project.create({ data: { name: formData.get("name") as string } });

// User just created it, so show it immediately
updateTag("projects");
}

export async function syncFromGitHub() {
await importRepos();
// Background refresh is fine here
revalidateTag("projects", "max");
}`,
    filename: "app/actions.ts",
    language: "tsx",
    highlight: [8, 14],
  },
  {
    type: "comparison",
    columns: ["", "updateTag", "revalidateTag(tag, \"max\")"],
    items: [
      { label: "Where", left: "Server Actions only", right: "Server Actions and Route Handlers" },
      { label: "Next request", left: "Waits for fresh data", right: "Gets cached data, refreshes in background" },
      { label: "Use for", left: "Read-your-own-writes (forms, likes)", right: "Webhooks, syncs, admin updates" },
    ],
  },
  { type: "heading", content: "Per-User Caching with 'use cache: private'", level: 3 },
  {
    type: "text",
    content:
      "Regular 'use cache' can't read cookies() or headers(), because the result is shared by everyone. 'use cache: private' can: it caches per user, and in production the result is reused only within one request, never shared between users. Use it for personalized data like recommendations.",
  },
  {
    type: "code",
    code: `import { cookies } from "next/headers";
import { cacheLife } from "next/cache";

async function getRecommendations(productId: string) {
"use cache: private";
cacheLife({ stale: 60 });
const session = (await cookies()).get("session-id")?.value ?? "guest";
return getPersonalizedRecommendations(productId, session);
}`,
    filename: "use cache: private",
    language: "tsx",
    highlight: [5, 7],
  },
  { type: "heading", content: "Cross-Deployment Caching with 'use cache: remote' (16.5)", level: 3 },
  {
    type: "text",
    content:
      "'use cache: remote' stores results in a shared remote cache (on Vercel, the Runtime Cache) instead of in memory. Since Next.js 16.5, those entries survive a redeploy: if the function's code, the code it imports, and the environment variables it reads haven't changed, the new deployment reuses the old cache instead of starting cold.",
  },
  {
    type: "code",
    code: `import { db } from "@/lib/db";

export async function getProduct(id: string) {
"use cache: remote";
return db.product.findUnique({ where: { id } });
}`,
    filename: "src/app/catalog/data.ts",
    language: "tsx",
    highlight: [4],
  },
  {
    type: "callout",
    calloutType: "warning",
    title: "When the cache is NOT reused",
    content:
      "Turbopack builds the cache key from the function, everything it depends on, and the env values it reads.\n• Change any imported file → fresh cache\n• Change a read env variable → fresh cache\n• Dynamic env access like process.env[name] → Turbopack can't track it, so it falls back to a per-deployment key\nEntries still expire and revalidate normally with cacheLife() and cacheTag().",
  },
  {
    type: "video",
    title: "Watch and Learn",
    videos: [
      { id: "VBlSe8tvg4U", title: "Next.js Caching Explained", channel: "Lee Robinson" },
      { id: "RBM03RihZVs", title: "10 Common Mistakes (Data Fetching)", channel: "Lee Robinson" },
    ],
  },
];
