import { isLocale, type Locale } from "./locales";

/**
 * Prefixes known portfolio page routes with the active locale.
 * Anchors, external links, static files and unrelated paths are unchanged.
 */
export function localizeHref(locale: Locale, href: string): string {
  if (!href.startsWith("/") || href.startsWith("//")) {
    return href;
  }

  const suffixIndex = href.search(/[?#]/);
  const pathname = suffixIndex === -1 ? href : href.slice(0, suffixIndex);
  const suffix = suffixIndex === -1 ? "" : href.slice(suffixIndex);

  const segments = pathname.split("/");
  const routePath = isLocale(segments[1])
    ? `/${segments.slice(2).join("/")}` || "/"
    : pathname;

  const isPortfolioRoute =
    routePath === "/" ||
    routePath === "/experience" ||
    routePath === "/services" ||
    routePath === "/build-story" ||
    routePath.startsWith("/projects/");

  if (!isPortfolioRoute) {
    return href;
  }

  return `/${locale}${routePath === "/" ? "" : routePath}${suffix}`;
}
