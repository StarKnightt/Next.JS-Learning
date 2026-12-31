import Link from "next/link";
import type { Metadata } from "next";
import { chapters } from "@/lib/chapters";
import { NEXT_VERSION, LAST_UPDATED, formatDate, releases } from "@/lib/site";

export const metadata: Metadata = {
  title: "What's New in Next.js",
  description: `Every recent Next.js release with its date and what changed, linked to the chapter that teaches it. Current with Next.js ${NEXT_VERSION}.`,
  alternates: {
    canonical: "https://learn.prasen.dev/whats-new",
  },
  openGraph: {
    type: "website",
    url: "https://learn.prasen.dev/whats-new",
    title: "What's New in Next.js | Next.js Learning",
    description: `Recent Next.js releases, dates and changes. Current with Next.js ${NEXT_VERSION}.`,
    siteName: "Next.js Learning by Prasen",
  },
};

const chapterTitle = (slug: string) => chapters.find((c) => c.slug === slug);

export default function WhatsNewPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl md:text-5xl font-bold mb-4">What&apos;s New in Next.js</h1>
      <p className="text-lg opacity-70 mb-6 max-w-2xl">
        Every recent release, when it shipped, and what changed. Each change links to the chapter
        that teaches it.
      </p>
      <div className="flex flex-wrap gap-3 mb-12">
        <span className="brutal-border bg-brutal-yellow px-3 py-1 font-mono text-sm font-bold brutal-shadow-sm">
          Guide version: Next.js {NEXT_VERSION}
        </span>
        <span className="brutal-border bg-white px-3 py-1 font-mono text-sm font-bold brutal-shadow-sm">
          Last updated: <time dateTime={LAST_UPDATED}>{formatDate(LAST_UPDATED)}</time>
        </span>
      </div>

      <section className="brutal-border bg-brutal-cyan/30 p-5 sm:p-6 mb-8">
        <h2 className="text-xl font-bold mb-2">Coming in early 2027: Next.js 17</h2>
        <p className="opacity-80 mb-3">
          Turbopack becomes the only bundler and webpack support is removed. If your scripts still
          use <code className="font-mono font-semibold whitespace-nowrap">--webpack</code>, plan the move now. Next.js
          16 keeps getting critical and security fixes for at least 18 months after 17 ships.
        </p>
        <a
          href="https://nextjs.org/blog/deprecating-webpack-support-as-nextjs-moves-to-turbopack"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold underline"
        >
          Official announcement ↗
        </a>
      </section>

      <ol className="space-y-8">
        {releases.map((release, i) => (
          <li key={release.version} className="brutal-border bg-white p-5 sm:p-6 brutal-shadow-sm">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
              <h2 className="text-2xl sm:text-3xl font-bold font-mono">v{release.version}</h2>
              <time dateTime={release.date} className="text-sm font-semibold opacity-60">
                {formatDate(release.date)}
              </time>
              {i === 0 && (
                <span className="brutal-border-thin bg-brutal-lime px-2 py-0.5 text-xs font-bold uppercase">
                  Latest
                </span>
              )}
            </div>
            <p className="opacity-80 mb-4">{release.summary}</p>

            {release.highlights.length > 0 && (
              <ul className="space-y-2 mb-4">
                {release.highlights.map((h) => {
                  const ch = h.chapter ? chapterTitle(h.chapter) : undefined;
                  return (
                    <li key={h.text} className="flex gap-2 text-sm sm:text-base">
                      <span aria-hidden className="font-bold">→</span>
                      <span>
                        {h.text}
                        {h.experimental && (
                          <span className="ml-2 brutal-border-thin bg-brutal-orange/30 px-1.5 py-0.5 text-[10px] font-bold uppercase align-middle">
                            Experimental
                          </span>
                        )}
                        {ch && (
                          <Link
                            href={`/chapters/${ch.slug}`}
                            className="ml-2 text-sm font-semibold underline decoration-2 underline-offset-2 hover:bg-brutal-yellow"
                          >
                            Ch. {ch.number}
                          </Link>
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}

            {release.notes && (
              <a
                href={release.notes}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold opacity-70 hover:opacity-100 underline"
              >
                Official release notes ↗
              </a>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
