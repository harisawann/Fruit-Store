"use client";

import { Hammer } from "lucide-react";
import { ButtonLink } from "@/components/common/button";
import { EmptyState } from "@/components/common/empty-state";
import { Container } from "@/components/common/container";
import { localePath } from "@/i18n/config";
import { useLocale, useT } from "@/i18n/provider";

/** Temporary body of pages that are built in later phases (shop, about, help, contact, cart, account). Removed page by page. */
export function UnderConstruction({ title }: { title: string }) {
  const t = useT();
  const locale = useLocale();
  return (
    <Container className="py-10">
      <h1 className="sr-only">{title}</h1>
      <EmptyState
        icon={Hammer}
        title={t.states.soonTitle}
        description={t.states.soonBody}
        action={<ButtonLink href={localePath(locale, "/")} variant="outline">{t.common.backHome}</ButtonLink>}
      />
    </Container>
  );
}
