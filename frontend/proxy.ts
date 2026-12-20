import { NextResponse, type NextRequest } from "next/server";
import { isLocale, localeCookie, negotiateLocale } from "@/i18n/config";

/**
 * Locale routing. Every page lives under /en or /ur.
 * A path without a locale is redirected to the visitor's language (cookie, then Accept-Language, then English).
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];

  if (isLocale(first)) {
    const response = NextResponse.next();
    response.cookies.set(localeCookie, first, { path: "/", sameSite: "lax", maxAge: 60 * 60 * 24 * 365 });
    return response;
  }

  const locale = negotiateLocale(request.cookies.get(localeCookie)?.value, request.headers.get("accept-language"));
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

// Skip the API proxy, Next.js internals and files with an extension (images, fonts, favicon).
export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
