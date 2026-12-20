import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ApiStatus } from "@/components/common/api-status";
import { Container, Section } from "@/components/common/container";
import { isLocale, localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { siteName } from "@/utils/env";

/** Temporary home page. The real homepage (hero slider, quality strip, product sections) is built in Phase 7. */
export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const isDev = process.env.NODE_ENV !== "production";

  return (
    <Section>
      <Container className="space-y-6">
        <h1>{siteName || t.site.tagline}</h1>
        <p className="max-w-xl text-lg text-muted">{t.site.tagline}</p>
        {isDev && (
          <div className="max-w-xl space-y-4">
            <p>
              <Link className="font-semibold text-forest underline underline-offset-4" href={localePath(locale, "/design-system")}>
                Open the design system style guide
              </Link>
            </p>
            <Suspense fallback={<p>Checking backend...</p>}>
              <ApiStatus />
            </Suspense>
          </div>
        )}
      </Container>
    </Section>
  );
}
