import { defaultLocale, isLocale, locales, type Locale } from "./config.ts";

/**
 * Pick a locale from a saved cookie first, then the Accept-Language header,
 * then the default (Bangla). Pure and unit-tested; proxy.ts is a thin wrapper.
 */
export function negotiateLocale(
  cookieValue: string | undefined | null,
  acceptLanguage: string | undefined | null,
): Locale {
  if (isLocale(cookieValue)) return cookieValue;
  if (acceptLanguage) {
    const ranked = acceptLanguage
      .split(",")
      .map((part) => {
        const [tag, ...params] = part.trim().split(";");
        const q = params
          .map((p) => p.trim())
          .find((p) => p.startsWith("q="));
        const quality = q ? Number.parseFloat(q.slice(2)) : 1;
        return { tag: tag.toLowerCase(), quality: Number.isNaN(quality) ? 0 : quality };
      })
      .filter((entry) => entry.tag && entry.quality > 0)
      .sort((a, b) => b.quality - a.quality);
    for (const { tag } of ranked) {
      if (tag === "*") return defaultLocale;
      const primary = tag.split("-")[0];
      if (isLocale(primary)) return primary;
    }
  }
  return defaultLocale;
}

export { locales };
