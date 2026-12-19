# Changelog

All notable changes to this project are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.1.0] - 2026-12-19

### Added

- Bangla (default) and English routing under `app/[locale]`, with
  `proxy.ts` redirecting unprefixed URLs by cookie, then
  `Accept-Language`, then Bangla.
- Typed dictionaries; a missing translation fails the build.
- `Intl`-based formatting: Bengali numerals with lakh-crore grouping,
  Taka from integer poisha, `Asia/Dhaka` dates, percent, compact numbers,
  plural categories, and parsing of Bangla-digit input.
- SEO metadata with canonical and hreflang alternates, `sitemap.xml`,
  `robots.txt`, and a web app manifest.
- Accessible base UI: skip link, visible focus, `aria-current` language
  switcher that preserves the current page, reduced-motion support.
- 13 unit tests using the Node test runner.
