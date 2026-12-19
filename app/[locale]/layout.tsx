import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { isLocale, localeTags, locales, localizedPath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw;
  const dict = getDictionary(locale);
  return (
    <html lang={localeTags[locale]}>
      <body>
        <a className="skip-link" href="#main">
          {dict.nav.skipToContent}
        </a>
        <header className="site-header">
          <Link className="brand" href={localizedPath(locale)}>
            {dict.siteName}
          </Link>
          <nav aria-label={dict.siteName}>
            <ul className="main-nav">
              <li>
                <Link href={localizedPath(locale)}>{dict.nav.home}</Link>
              </li>
              <li>
                <Link href={localizedPath(locale, "/about")}>{dict.nav.about}</Link>
              </li>
            </ul>
          </nav>
          <LanguageSwitcher locale={locale} label={dict.nav.language} />
        </header>
        <main id="main" className="site-main">
          {children}
        </main>
        <footer className="site-footer">
          <p>{dict.footer}</p>
        </footer>
      </body>
    </html>
  );
}
