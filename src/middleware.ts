import { defineMiddleware } from "astro:middleware";
import { LOCALES, DEFAULT_LOCALE, type Locale } from "./i18n";

export const onRequest = defineMiddleware(({ request, redirect }, next) => {
  const url = new URL(request.url);
  const pathname = url.pathname;

  // Skip assets and API routes
  if (
    pathname.startsWith("/_") ||
    pathname.startsWith("/api") ||
    pathname.match(/\.(ico|svg|png|jpg|webp|css|js|woff2?)$/)
  ) {
    return next();
  }

  const firstSegment = pathname.split("/")[1] as Locale;
  const hasLocalePrefix = LOCALES.includes(firstSegment);

  // If the URL already contains a locale prefix, let it proceed.
  if (hasLocalePrefix) {
    return next();
  }

  // No locale prefix: redirect to default locale (Spanish) with same path.
  const target = `/${DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}`;
  return redirect(target + url.search, 302);
});
