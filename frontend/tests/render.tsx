import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { I18nProvider } from "@/i18n/provider";
import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";

export function renderWithI18n(ui: ReactElement, locale: Locale = "en") {
  return render(
    <I18nProvider locale={locale} dictionary={getDictionary(locale)}>
      {ui}
    </I18nProvider>,
  );
}
