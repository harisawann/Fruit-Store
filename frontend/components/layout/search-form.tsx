"use client";

import { Search } from "lucide-react";
import { useEffect, useRef } from "react";
import { Button } from "@/components/common/button";
import { Input } from "@/components/forms/input";
import { localePath } from "@/i18n/config";
import { useLocale, useT } from "@/i18n/provider";

/** Plain GET form to the shop page: works without JavaScript, and the shop (Phase 7) reads ?q=. */
export function SearchForm({ autoFocus = false, onEscape }: { autoFocus?: boolean; onEscape?: () => void }) {
  const t = useT();
  const locale = useLocale();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  return (
    <form
      action={localePath(locale, "/shop")}
      method="get"
      role="search"
      className="flex gap-2"
      onKeyDown={(e) => {
        if (e.key === "Escape") onEscape?.();
      }}
    >
      <Input ref={inputRef} type="search" name="q" aria-label={t.header.search} placeholder={t.header.searchPlaceholder} />
      <Button type="submit" variant="secondary">
        <Search className="size-5" aria-hidden="true" />
        <span className="hidden sm:inline">{t.header.searchSubmit}</span>
        <span className="sr-only sm:hidden">{t.header.searchSubmit}</span>
      </Button>
    </form>
  );
}
