import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Providers } from "@/components/providers";
import { isLocale, localeDirection, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { siteName, siteUrl } from "@/utils/env";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    metadataBase: siteUrl ? new URL(siteUrl) : undefined,
    title: { default: siteName || "Store", template: `%s | ${siteName || "Store"}` },
    description: getDictionary(locale).site.tagline,
    alternates: { languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])) },
  };
}

/** Root layout. Sets the page language and direction (LTR for English, RTL for Urdu). */
export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html lang={locale} dir={localeDirection[locale]}>
      <body className="flex min-h-dvh flex-col">
        <Providers locale={locale} dictionary={getDictionary(locale)}>
          {children}
        </Providers>
      </body>
    </html>
  );
}
