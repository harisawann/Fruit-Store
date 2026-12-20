import Link from "next/link";
import { Container } from "@/components/common/container";
import { Logo } from "@/components/common/logo";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { siteName } from "@/utils/env";
import { navItems } from "./nav-items";
import { CurrentYear } from "./current-year";

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterProps {
  locale: Locale;
  /** Product categories. Loaded from the catalog API in Phase 7; the column is hidden while empty. */
  categories?: FooterLink[];
  /** Policy pages (returns, delivery, privacy). Managed in the admin from Phase 13. */
  policies?: FooterLink[];
  /** Social media profiles. Managed in the admin business settings from Phase 12. */
  socials?: FooterLink[];
  /** Business contact details. Managed in the admin; never hardcoded here. */
  contact?: { phone?: string; email?: string; address?: string; hours?: string };
}

function LinkColumn({ title, links }: { title: string; links: FooterLink[] }) {
  if (links.length === 0) return null;
  return (
    <div>
      <h2 className="mb-3 font-sans text-base font-semibold text-paper">{title}</h2>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-paper/80 underline-offset-4 hover:text-paper hover:underline focus-visible:outline-brand">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer({ locale, categories = [], policies = [], socials = [], contact }: FooterProps) {
  const t = getDictionary(locale);
  const quickLinks = navItems.map(({ key, href }) => ({ label: t.nav[key], href: localePath(locale, href) }));
  const contactLines = contact ? [contact.phone, contact.email, contact.address, contact.hours].filter(Boolean) : [];

  return (
    <footer className="mt-auto bg-forest text-paper">
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3 sm:col-span-2 lg:col-span-1">
          <div className="[&_span]:text-paper">
            <Logo href={localePath(locale, "/")} />
          </div>
          <p className="max-w-xs text-paper/80">{t.site.tagline}</p>
        </div>

        <LinkColumn title={t.footer.quickLinks} links={quickLinks} />
        <LinkColumn title={t.footer.categories} links={categories} />
        <LinkColumn title={t.footer.policies} links={policies} />

        {contactLines.length > 0 && (
          <div>
            <h2 className="mb-3 font-sans text-base font-semibold text-paper">{t.footer.contactUs}</h2>
            <address className="space-y-2 not-italic text-paper/80">
              {contactLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </address>
          </div>
        )}

        <LinkColumn title={t.footer.followUs} links={socials} />
      </Container>

      <div className="border-t border-paper/15">
        <Container className="py-5 text-sm text-paper/80">
          © <CurrentYear /> {siteName} {t.footer.rights}
        </Container>
      </div>
    </footer>
  );
}
