import { NextResponse, type NextRequest } from "next/server";
import { isLocale, LOCALE_COOKIE, stripLocale } from "./lib/i18n/config";
import { negotiateLocale } from "./lib/i18n/negotiate";

/**
 * Locale routing (Next.js 16 proxy, formerly middleware):
 * - /about        -> redirect to /bn/about or /en/about (cookie, then
 *                    Accept-Language, then Bangla)
 * - /bn/about     -> pass through and remember the choice in a cookie
 * Static files, _next assets and metadata routes are excluded by the matcher.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const firstSegment = pathname.split("/")[1];
  if (isLocale(firstSegment)) {
    const response = NextResponse.next();
    response.cookies.set(LOCALE_COOKIE, firstSegment, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
    return response;
  }
  const locale = negotiateLocale(
    request.cookies.get(LOCALE_COOKIE)?.value,
    request.headers.get("accept-language"),
  );
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${stripLocale(pathname) === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|manifest.webmanifest|.*\\..*).*)",
  ],
};
