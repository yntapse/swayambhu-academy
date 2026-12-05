import type { MetadataRoute } from "next";

const siteUrl = "https://swayambhuacademy.com";
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    ["/", 1, "weekly"],
    ["/programs", 0.9, "weekly"],
    ["/sql-masterclass", 0.95, "weekly"],
    ["/services", 0.8, "monthly"],
    ["/book-a-call", 0.8, "monthly"],
    ["/contact", 0.7, "monthly"],
  ] as const;

  return routes.map(([path, priority, changeFrequency]) => ({
    url: `${siteUrl}${path}`,
    priority,
    changeFrequency,
  }));
}
