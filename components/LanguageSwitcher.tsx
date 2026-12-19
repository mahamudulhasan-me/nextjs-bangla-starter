"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  localeNames,
  localeTags,
  locales,
  localizedPath,
  stripLocale,
  type Locale,
} from "@/lib/i18n/config";

/**
 * Language links that keep the current page: /bn/about <-> /en/about.
 * Each link carries hrefLang for crawlers and assistive tech and marks the
 * active language with aria-current.
 */
export function LanguageSwitcher({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const path = stripLocale(usePathname() ?? "/");
  return (
    <nav aria-label={label}>
      <ul className="language-switcher">
        {locales.map((other) => (
          <li key={other}>
            <Link
              href={localizedPath(other, path)}
              hrefLang={localeTags[other]}
              lang={localeTags[other]}
              aria-current={other === locale ? "true" : undefined}
              className={other === locale ? "is-active" : undefined}
            >
              {localeNames[other]}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
