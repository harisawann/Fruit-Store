"use client";

import { SearchX } from "lucide-react";
import { ButtonLink } from "@/components/common/button";
import { Container } from "@/components/common/container";
import { EmptyState } from "@/components/common/empty-state";
import { localePath } from "@/i18n/config";
import { useLocale, useT } from "@/i18n/provider";

export function NotFoundContent() {
  const t = useT();
  const locale = useLocale();
  return (
    <Container className="py-10">
      <EmptyState
        icon={SearchX}
        headingLevel="h1"
        title={t.states.notFoundTitle}
        description={t.states.notFoundBody}
        action={<ButtonLink href={localePath(locale, "/")}>{t.common.backHome}</ButtonLink>}
      />
    </Container>
  );
}
