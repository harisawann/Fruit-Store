import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SkipLink } from "@/components/layout/skip-link";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

/** Customer-facing shell: skip link, header, page content, footer. (The admin dashboard gets its own layout in Phase 12.) */
export default async function StoreLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <SkipLink label={t.common.skipToContent} />
      {/* Header reads the current URL (active link, language switch). On routes whose URL is only known at request time (404s) it streams in. */}
      <Suspense fallback={<div aria-hidden="true" className="h-16 border-b border-line bg-paper lg:h-20" />}>
        <Header cartCount={0} />
      </Suspense>
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <Footer locale={locale} />
    </>
  );
}
