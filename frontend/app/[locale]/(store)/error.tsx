"use client";

import { Button } from "@/components/common/button";
import { Container } from "@/components/common/container";
import { ErrorState } from "@/components/common/error-state";
import { useT } from "@/i18n/provider";

/** Shown when a page throws. Customers see a friendly message; the technical error stays in the logs. */
export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useT();
  return (
    <Container className="py-10">
      <ErrorState
        headingLevel="h1"
        title={t.states.errorTitle}
        description={t.states.errorBody}
        action={<Button onClick={reset}>{t.common.retry}</Button>}
      />
    </Container>
  );
}
