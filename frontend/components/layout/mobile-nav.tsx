"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Button } from "@/components/common/button";
import { Logo } from "@/components/common/logo";
import { localePath } from "@/i18n/config";
import { useLocale, useT } from "@/i18n/provider";
import { cn } from "@/utils/cn";
import { navItems } from "./nav-items";

/**
 * Slide-in navigation for phones and tablets. Uses the native <dialog> element, which gives a focus trap,
 * Escape-to-close, scroll lock and "everything else is inert" behaviour for free.
 */
export function MobileNav() {
  const t = useT();
  const locale = useLocale();
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Close after navigating, and when the window grows to desktop width.
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => e.matches && dialogRef.current?.close();
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <Button variant="ghost" size="icon" className="lg:hidden" aria-label={t.nav.menu} aria-haspopup="dialog" onClick={() => dialogRef.current?.showModal()}>
        <Menu className="size-6" aria-hidden="true" />
      </Button>

      <dialog
        ref={dialogRef}
        aria-label={t.nav.primary}
        // A click on the dialog element itself (not its content) is a click on the dark backdrop.
        onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
        className="fixed inset-y-0 start-0 end-auto m-0 h-dvh max-h-none w-[min(22rem,88vw)] max-w-none bg-transparent p-0 backdrop:bg-black/50 open:animate-[drawer-in_220ms_ease-out]"
      >
        <div className="flex h-full flex-col bg-paper shadow-(--shadow-lift)">
          <div className="flex h-16 items-center justify-between border-b border-line px-4">
            <Logo href={localePath(locale, "/")} />
            <Button variant="ghost" size="icon" aria-label={t.nav.closeMenu} onClick={() => dialogRef.current?.close()}>
              <X className="size-6" aria-hidden="true" />
            </Button>
          </div>
          <nav aria-label={t.nav.primary} className="flex-1 overflow-y-auto p-3">
            <ul className="space-y-1">
              {navItems.map(({ key, href }) => {
                const full = localePath(locale, href);
                const active = pathname === full;
                return (
                  <li key={key}>
                    <Link
                      href={full}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-12 items-center rounded-xl px-4 text-lg font-semibold text-forest hover:bg-forest-soft",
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
        </div>
      </dialog>
    </>
  );
}
