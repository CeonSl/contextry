import type { Translations } from "../types/i18n";
import { en } from "./en";
import { es } from "./es";

export const LOCALES = ["en", "es"] as const;
export const DEFAULT_LOCALE = "es" as const;

export type Locale = (typeof LOCALES)[number];

const dictionaries: Record<Locale, Translations> = { en, es };

/** Returns the translation dictionary for the given locale. Falls back to default. */
export function useTranslations(lang: string): Translations {
  const locale = LOCALES.includes(lang as Locale)
    ? (lang as Locale)
    : DEFAULT_LOCALE;
  return dictionaries[locale];
}

/** Extracts the locale from the current Astro URL pathname (e.g. "/es/health" → "es"). */
export function getLangFromUrl(url: URL): Locale {
  const [, lang] = url.pathname.split("/");
  return LOCALES.includes(lang as Locale) ? (lang as Locale) : DEFAULT_LOCALE;
}

/** Builds a localized path: localizePath("/health", "es") → "/es/health" */
export function localizePath(path: string, lang: Locale): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return lang === DEFAULT_LOCALE ? clean : `/${lang}${clean}`;
}

/** Returns alternate locale links for <link rel="alternate"> hreflang tags. */
export function getAlternateLinks(
  url: URL,
): Array<{ lang: Locale; href: string }> {
  const lang = getLangFromUrl(url);
  const pathWithoutLang =
    url.pathname.replace(new RegExp(`^/${lang}`), "") || "/";
  return LOCALES.map((l) => ({
    lang: l,
    href: localizePath(pathWithoutLang, l),
  }));
}
