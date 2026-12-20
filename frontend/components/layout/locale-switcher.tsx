"use client";

import { Languages } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeLabel, switchLocalePath, type Locale } from "@/i18n/config";
import { useLocale, useT } from "@/i18n/provider";
import { cn } from "@/utils/cn";
import { buttonVariants } from "@/components/common/button";

/** Link to the same page in the other language. Each language name is written in its own language and font. */
export function LocaleSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const t = useT();
  const pathname = usePathname() ?? `/${locale}`;
  const target = locales.find((l) => l !== locale) as Locale;

  return (
    <Link
      href={switchLocalePath(pathname, target)}
      hrefLang={target}
      lang={target}
      aria-label={`${t.header.switchLanguage}: ${localeLabel[target]}`}
      className={cn(buttonVariants({ variant: "ghost", size: "md" }), "px-3", className)}
    >
      <Languages className="size-5" aria-hidden="true" />
      <span>{localeLabel[target]}</span>
    </Link>
  );
}
