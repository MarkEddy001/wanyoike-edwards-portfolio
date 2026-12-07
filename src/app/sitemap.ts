import type { MetadataRoute } from "next";
import { projects } from "@/lib/data";
import siteUrl from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const projectPaths = projects
    .map((project) => project.href)
    .filter((href): href is string => Boolean(href && href.startsWith("/")))
    .filter((href, index, all) => all.indexOf(href) === index)
    .map((href) => ({
      url: `${base}${href}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/experience`, changeFrequency: "monthly", priority: 0.8 },
    ...projectPaths,
  ];
}
