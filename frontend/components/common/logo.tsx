import Link from "next/link";
import { cn } from "@/utils/cn";
import { siteName } from "@/utils/env";

/** Temporary logo mark. The real logo is uploaded by the admin in Phase 12 (business settings). */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("size-9", className)} aria-hidden="true">
      <circle cx="20" cy="22" r="15" fill="var(--color-brand)" />
      <path d="M20 8c0-4 4-6 8-6 0 4-3 7-8 6Z" fill="var(--color-forest)" />
      <path d="M20 8v6" stroke="var(--color-forest)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ href, className }: { href: string; className?: string }) {
  return (
    <Link href={href} className={cn("inline-flex items-center gap-2 rounded-lg", className)}>
      <LogoMark />
      <span className="font-display text-xl font-semibold text-forest">{siteName || "Store"}</span>
    </Link>
  );
}
