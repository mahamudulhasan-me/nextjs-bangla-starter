export const locales = ["bn", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "bn";

/** BCP 47 tags used for <html lang>, Intl formatting and hreflang. */
export const localeTags: Record<Locale, string> = {
  bn: "bn-BD",
  en: "en-BD",
};

export const localeNames: Record<Locale, string> = {
  bn: "বাংলা",
  en: "English",
};

export const LOCALE_COOKIE = "NEXT_LOCALE";

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "bn" || value === "en";
}

/** "/about" in bn -> "/bn/about"; "/" in en -> "/en". */
export function localizedPath(locale: Locale, path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return clean === "/" ? `/${locale}` : `/${locale}${clean}`;
}

/** Strip a leading /bn or /en segment. "/bn/about" -> "/about", "/bn" -> "/". */
export function stripLocale(pathname: string): string {
  const match = pathname.match(/^\/(bn|en)(?=\/|$)/);
  if (!match) return pathname;
  const rest = pathname.slice(match[0].length);
  return rest === "" ? "/" : rest;
}
