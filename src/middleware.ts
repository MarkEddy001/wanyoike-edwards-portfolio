import { NextRequest, NextResponse } from "next/server";
import {
  defaultLocale,
  isLocale,
} from "./lib/i18n/locales";

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const firstSegment = pathname.split("/")[1];

  // Already has a supported locale.
  if (isLocale(firstSegment)) {
    return NextResponse.next();
  }

  // Send unprefixed routes to the default locale.
  const url = request.nextUrl.clone();

  url.pathname =
    pathname === "/"
      ? `/${defaultLocale}`
      : `/${defaultLocale}${pathname}`;

  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\..*).*)",
  ],
};
