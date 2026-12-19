import type { MetadataRoute } from "next";
import { localeTags, locales, localizedPath } from "@/lib/i18n/config";
import { routes, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.flatMap((route) =>
    locales.map((locale) => ({
      url: `${siteUrl()}${localizedPath(locale, route)}`,
      alternates: {
        languages: Object.fromEntries(
          locales.map((other) => [
            localeTags[other],
            `${siteUrl()}${localizedPath(other, route)}`,
          ]),
        ),
      },
    })),
  );
}
