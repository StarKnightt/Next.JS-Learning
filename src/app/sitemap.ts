import type { MetadataRoute } from "next";
import { chapters } from "@/lib/chapters";
import { LAST_UPDATED } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://learn.prasen.dev";

  const chapterRoutes = chapters.map((chapter) => ({
    url: `${baseUrl}/chapters/${chapter.slug}`,
    lastModified: new Date(LAST_UPDATED),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(LAST_UPDATED),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/roadmap`,
      lastModified: new Date(LAST_UPDATED),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/whats-new`,
      lastModified: new Date(LAST_UPDATED),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...chapterRoutes,
  ];
}
