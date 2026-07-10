"use client";

import * as React from "react";
import { dictionaries, en, type Dictionary, type Locale } from "./dictionaries";

interface LocaleContextValue {
  locale: Locale;
  t: Dictionary;
}

const LocaleContext = React.createContext<LocaleContextValue>({
  locale: "en",
  t: en,
});

export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const value = React.useMemo<LocaleContextValue>(
    () => ({ locale, t: dictionaries[locale] }),
    [locale]
  );
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  return React.useContext(LocaleContext);
}

/** Replace {token} placeholders in a translated string, e.g. format("{n} tickets", { n: 5 }) */
export function format(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? `{${key}}`));
}

/** Prefix an English-style app path (e.g. "/tickets/TCK-1042") with /ja when in the Japanese locale. */
export function localizedHref(locale: Locale, href: string): string {
  return locale === "ja" ? `/ja${href}` : href;
}
