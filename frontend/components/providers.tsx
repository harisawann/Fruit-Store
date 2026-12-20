"use client";

import { MotionConfig } from "framer-motion";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import { Toaster } from "sonner";
import { I18nProvider } from "@/i18n/provider";
import { localeDirection, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function Providers({ locale, dictionary, children }: { locale: Locale; dictionary: Dictionary; children: ReactNode }) {
  // One QueryClient per browser session. Prices and stock are never cached here for long: always re-verified by the API.
  const [queryClient] = useState(() => new QueryClient({ defaultOptions: { queries: { staleTime: 30_000, retry: 1 } } }));

  return (
    <I18nProvider locale={locale} dictionary={dictionary}>
      <QueryClientProvider client={queryClient}>
        {/* reducedMotion="user": every Framer Motion animation honours the OS "reduce motion" setting */}
        <MotionConfig reducedMotion="user">
          {children}
          <Toaster position="top-center" dir={localeDirection[locale]} richColors closeButton />
        </MotionConfig>
      </QueryClientProvider>
    </I18nProvider>
  );
}
