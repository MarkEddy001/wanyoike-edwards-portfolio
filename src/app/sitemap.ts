import type { MetadataRoute } from "next";
import { projects } from "@/lib/data";
import { supportedLanguages } from "@/lib/i18n/locales";
import siteUrl from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();

  function languageAlternates(path: string): Record<string, string> {
    const languages: Record<string, string> = {};

    for (const { code } of supportedLanguages) {
      languages[code] = `${base}/${code}${path}`;
    }

    languages["x-default"] = `${base}/en${path}`;
    return languages;
  }

  const corePages = supportedLanguages.flatMap(({ code }) => [
    {
      url: `${base}/${code}`,
      changeFrequency: "weekly" as const,
      priority: 1,
      alternates: {
        languages: languageAlternates(""),
      },
    },
    {
      url: `${base}/${code}/experience`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: {
        languages: languageAlternates("/experience"),
      },
    },
    {
      url: `${base}/${code}/services`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: {
        languages: languageAlternates("/services"),
      },
    },
    {
      url: `${base}/${code}/about`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates: {
        languages: languageAlternates("/about"),
      },
    },
  ]);

  // Project case studies remain English-only until their content is translated.
  const projectPaths = Array.from(
    new Set(
      projects
        .map((project) => project.href)
        .filter(
          (href): href is string =>
            typeof href === "string" && href.startsWith("/projects/"),
        ),
    ),
  );

  const projectPages = projectPaths.map((path) => ({
    url: `${base}/en${path}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...corePages, ...projectPages];
}
