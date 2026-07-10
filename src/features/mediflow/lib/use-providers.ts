"use client";

import * as React from "react";
import type { Provider } from "@/features/mediflow/types";
import { getProviders } from "@/features/mediflow/mock/providers";
import { useMediflowStore } from "@/features/mediflow/mediflow-store";
import { useLocale } from "@/lib/i18n/locale-context";

export function useLiveProviders(): Provider[] {
  const { locale } = useLocale();
  const { extraProviders, providerOverrides } = useMediflowStore();

  return React.useMemo(() => {
    const base = getProviders(locale).map((p) => (providerOverrides[p.id] ? { ...p, ...providerOverrides[p.id] } : p));
    return [...extraProviders, ...base];
  }, [locale, extraProviders, providerOverrides]);
}

export function useLiveProvider(id: string): Provider | undefined {
  const providers = useLiveProviders();
  return React.useMemo(() => providers.find((p) => p.id === id), [providers, id]);
}
