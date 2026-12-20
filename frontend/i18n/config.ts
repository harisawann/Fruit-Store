export const locales = ["en", "ur"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const localeCookie = "NEXT_LOCALE";

export const localeDirection: Record<Locale, "ltr" | "rtl"> = { en: "ltr", ur: "rtl" };
/** Name of each language written in that language (shown in the language switcher). */
export const localeLabel: Record<Locale, string> = { en: "English", ur: "اردو" };

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

/** Picks a locale from a cookie value and an Accept-Language header. */
export function negotiateLocale(cookieValue: string | undefined, acceptLanguage: string | null): Locale {
  if (isLocale(cookieValue)) return cookieValue;
  if (acceptLanguage && /(^|,)\s*ur\b/i.test(acceptLanguage)) return "ur";
  return defaultLocale;
}

/** Replaces the locale segment of a path: /en/shop -> /ur/shop. */
export function switchLocalePath(pathname: string, target: Locale): string {
  const parts = pathname.split("/");
  if (isLocale(parts[1])) {
    parts[1] = target;
    return parts.join("/") || `/${target}`;
  }
  return `/${target}${pathname === "/" ? "" : pathname}`;
}

/** Prefixes an internal path with the locale: ("/shop", "ur") -> "/ur/shop". */
export function localePath(locale: Locale, path: string): string {
  return `/${locale}${path === "/" ? "" : path}`;
}

/** Tiny {placeholder} formatter for dictionary strings. */
export function format(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? `{${key}}`));
}
