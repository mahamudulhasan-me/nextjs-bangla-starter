# Next.js Bangla Starter

A Next.js 16 + TypeScript starter for Bangladeshi websites that need **Bangla
first, English included**: typed i18n dictionaries, Bengali numerals, Taka
currency, Dhaka dates, SEO metadata and an accessible UI, with no i18n
library and no CSS framework.

| URL | Language |
| --- | --- |
| `/bn`, `/bn/about` | বাংলা (default) |
| `/en`, `/en/about` | English |
| `/`, `/about` | Redirects to the visitor's language |

## What is included

- **i18n routing** — every page lives under `app/[locale]`; `proxy.ts`
  (Next.js 16's renamed middleware) redirects a URL without a language
  prefix using a cookie first, then `Accept-Language`, then Bangla.
- **Typed dictionaries** — Bangla defines the shape in
  `lib/i18n/dictionaries.ts`; English must provide every key or the build
  fails, so a missing translation cannot ship silently.
- **Bangla formatting** (`lib/i18n/format.ts`, built on `Intl`):
  - Numbers: `1234567.89` → `১২,৩৪,৫৬৭.৮৯` (Bengali numerals, lakh-crore grouping)
  - Taka: integer poisha in, `১,২৫০.৫০৳` out, so money never sits in a float
  - Dates in `Asia/Dhaka`: `শনিবার, ১৯ ডিসেম্বর, ২০২৬`
  - Percent, compact (`১২ লা`), plural categories
  - Parsing input typed with Bangla digits: `১২,৩৪,৫৬৭.৮৯` → `1234567.89`
- **SEO** — per-page canonical, `hreflang` alternates (`bn-BD`, `en-BD`,
  `x-default` → Bangla), Open Graph locale, `sitemap.xml` with language
  alternates, `robots.txt`, web app manifest.
- **Accessible UI** — skip link, visible keyboard focus, `aria-current` on
  the active language, semantic landmarks, `prefers-reduced-motion` support,
  system font stack with Bengali fallbacks.
- **Static by default** — both locales prerender at build time
  (`generateStaticParams`); the only client component is the language
  switcher, which preserves the current page.

## Quick start

Requires Node.js 22 or newer.

```bash
npm install
cp .env.example .env   # set NEXT_PUBLIC_SITE_URL
npm run dev            # http://localhost:3000 -> redirects to /bn
```

```bash
npm test         # 13 unit tests (formatting, negotiation, dictionaries, SEO)
npm run typecheck
npm run build    # prerenders /bn, /en, /bn/about, /en/about, sitemap, robots
```

## Configuration

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public origin, no trailing slash, e.g. `https://example.com`. Used for canonical, hreflang, sitemap, robots and Open Graph URLs. Defaults to `http://localhost:3000`. |

## Architecture

```text
app/
  [locale]/
    layout.tsx        Root layout: <html lang="bn-BD|en-BD">, header, footer
    page.tsx          Home with live formatting examples
    about/page.tsx    Second page, shows the pattern for adding routes
    not-found.tsx     Bangla 404 (params are unavailable there)
  sitemap.ts          All routes x locales, with hreflang alternates
  robots.ts           Allow all + sitemap URL
  manifest.ts         Web app manifest (Bangla)
  globals.css         Accessible base styles, no framework
components/
  LanguageSwitcher.tsx  Client component, keeps the current path
lib/
  i18n/config.ts        Locales, BCP 47 tags, path helpers
  i18n/negotiate.ts     Cookie / Accept-Language negotiation (pure, tested)
  i18n/dictionaries.ts  Typed bn + en copy
  i18n/format.ts        Intl number / Taka / date / percent / parsing
  seo.ts                pageMetadata(): canonical, hreflang, Open Graph
  site.ts               Site URL + route list for the sitemap
proxy.ts                Locale redirect + preference cookie
tests/                  Node test runner, no extra dependencies
```

### Adding a page

1. Create `app/[locale]/your-page/page.tsx`, validate `locale` with
   `isLocale`, read copy from `getDictionary(locale)`.
2. Add its strings to both dictionaries (TypeScript enforces parity).
3. Add the path to `routes` in `lib/site.ts` so the sitemap includes it.
4. Return `pageMetadata(locale, "/your-page", { title, description })`
   from `generateMetadata`.

### Adding a language

Add the code to `locales` and `localeTags` in `lib/i18n/config.ts`, add a
dictionary in `lib/i18n/dictionaries.ts`, and update the `isLocale` check.
Routing, sitemap and hreflang follow automatically.

## Honest limitations

- This is a starter, not a CMS: copy lives in TypeScript dictionaries, so
  editors need a code change to update text.
- Formatting output follows the runtime's CLDR/ICU data (`bn-BD` / `en-BD`);
  exact spacing around `৳` can vary between Node and browser versions.
- Dates use the Gregorian calendar with Bangla month names, not the Bangla
  (Bengali) calendar.
- No bundled webfont: the CSS uses a system stack with Bengali fallbacks.
  Add `next/font` (for example Hind Siliguri or Noto Sans Bengali) if you
  want a guaranteed typeface; that downloads font files at build time.
- The 404 page is Bangla-only because Next.js does not pass route params to
  `not-found.tsx`; it links back to `/bn`, where the switcher is available.

## Licence

MIT. See [LICENSE](LICENSE).
