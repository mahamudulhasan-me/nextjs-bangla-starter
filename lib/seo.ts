import type { Metadata } from "next";
import { defaultLocale, localeTags, locales, localizedPath, type Locale } from "./i18n/config.ts";
import { getDictionary } from "./i18n/dictionaries.ts";
import { siteUrl } from "./site.ts";

/**
 * Metadata for one localized page: title, description, canonical, hreflang
 * alternates (bn-BD, en-BD, x-default -> Bangla) and Open Graph locale.
 */
export function pageMetadata(
  locale: Locale,
  path: string,
  page: { title: string; description: string },
): Metadata {
  const dict = getDictionary(locale);
  const languages: Record<string, string> = {};
  for (const other of locales) {
    languages[localeTags[other]] = `${siteUrl()}${localizedPath(other, path)}`;
  }
  languages["x-default"] = `${siteUrl()}${localizedPath(defaultLocale, path)}`;
  const isHome = path === "/";
  return {
    metadataBase: new URL(siteUrl()),
    title: isHome ? page.title : `${page.title} | ${dict.siteName}`,
    description: page.description,
    alternates: {
      canonical: `${siteUrl()}${localizedPath(locale, path)}`,
      languages,
    },
    openGraph: {
      type: "website",
      siteName: dict.siteName,
      title: page.title,
      description: page.description,
      url: `${siteUrl()}${localizedPath(locale, path)}`,
      locale: localeTags[locale].replace("-", "_"),
      alternateLocale: locales
        .filter((other) => other !== locale)
        .map((other) => localeTags[other].replace("-", "_")),
    },
    twitter: { card: "summary", title: page.title, description: page.description },
  };
}
