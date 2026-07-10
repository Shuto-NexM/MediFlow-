"use client";

import { Suspense } from "react";
import { useLocale } from "@/lib/i18n/locale-context";
import { SettingsView } from "@/features/mediflow/components/settings/settings-view";

export default function SettingsPage() {
  const { t } = useLocale();

  return (
    <div className="px-9 py-7 pb-16">
      <div className="mb-5.5">
        <div className="text-[22px] font-bold tracking-tight text-foreground">{t.settings.title}</div>
        <div className="mt-1 text-[13.5px] text-muted-foreground">{t.settings.subtitle}</div>
      </div>
      <Suspense fallback={null}>
        <SettingsView />
      </Suspense>
    </div>
  );
}
