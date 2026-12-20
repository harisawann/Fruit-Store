"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search, ShoppingCart, User, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { buttonVariants } from "@/components/common/button";
import { Container } from "@/components/common/container";
import { Logo } from "@/components/common/logo";
import { format, localePath } from "@/i18n/config";
import { useLocale, useT } from "@/i18n/provider";
import { cn } from "@/utils/cn";
import { LocaleSwitcher } from "./locale-switcher";
import { MobileNav } from "./mobile-nav";
import { navItems } from "./nav-items";
import { SearchForm } from "./search-form";

/** Site header. `cartCount` is wired to the real cart in Phase 8. */
export function Header({ cartCount = 0 }: { cartCount?: number }) {
  const t = useT();
  const locale = useLocale();
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const iconButton = buttonVariants({ variant: "ghost", size: "icon" });

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <Container className="flex h-16 items-center gap-2 lg:h-20">
        <MobileNav />
        <Logo href={localePath(locale, "/")} />

        <nav aria-label={t.nav.primary} className="ms-8 hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map(({ key, href }) => {
              const full = localePath(locale, href);
              const active = pathname === full;
              return (
                <li key={key}>
                  <Link
                    href={full}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "inline-flex h-11 items-center rounded-xl px-4 font-semibold text-forest hover:bg-forest-soft",
                      active && "bg-brand-soft",
                    )}
                  >
                    {t.nav[key]}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ms-auto flex items-center gap-1">
          <button
            type="button"
            className={iconButton}
            aria-label={t.header.search}
            aria-expanded={searchOpen}
            aria-controls="header-search"
            onClick={() => setSearchOpen((open) => !open)}
          >
            {searchOpen ? <X className="size-6" aria-hidden="true" /> : <Search className="size-6" aria-hidden="true" />}
          </button>
          <LocaleSwitcher className="hidden sm:inline-flex" />
          <Link href={localePath(locale, "/account")} className={iconButton} aria-label={t.header.account}>
            <User className="size-6" aria-hidden="true" />
          </Link>
          <Link
            href={localePath(locale, "/cart")}
            className={cn(iconButton, "relative")}
            aria-label={cartCount > 0 ? format(t.header.cartCount, { count: cartCount }) : t.header.cart}
          >
            <ShoppingCart className="size-6" aria-hidden="true" />
            {cartCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute -top-0.5 -end-0.5 grid min-w-5 place-items-center rounded-full bg-brand px-1 text-xs font-bold leading-5 text-forest"
              >
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>
        </div>
      </Container>

      <AnimatePresence initial={false}>
        {searchOpen && (
          <motion.div
            id="header-search"
            key="search"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-line bg-paper"
          >
            <Container className="py-3">
              <SearchForm autoFocus onEscape={() => setSearchOpen(false)} />
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
