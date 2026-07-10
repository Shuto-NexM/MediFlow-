"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/lib/i18n/locale-context";
import { useLiveAppointments } from "@/features/mediflow/lib/use-appointments";
import { providerStatusColor } from "@/features/mediflow/mock/colors";
import { providerStatusLabel } from "@/features/mediflow/lib/labels";
import { ProviderAvatar } from "@/features/mediflow/components/ui/avatars";
import { StatusBadge } from "@/features/mediflow/components/ui/status-badge";
import { ProgressBarRow } from "@/features/mediflow/components/ui/charts";
import { EditProviderDialog } from "@/features/mediflow/components/providers/edit-provider-dialog";
import type { Provider } from "@/features/mediflow/types";

export function ProviderDetailDialog({
  provider,
  open,
  onOpenChange,
}: {
  provider: Provider;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { t } = useLocale();
  const [editOpen, setEditOpen] = useState(false);
  const today = useLiveAppointments("today");
  const schedule = today.filter((a) => a.providerId === provider.id).sort((a, b) => a.startHour - b.startHour);

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="sr-only">{provider.name}</DialogTitle>
          </DialogHeader>
          <div className="flex items-center gap-3.5">
            <ProviderAvatar id={provider.id} initials={provider.initials} size="lg" />
            <div className="min-w-0 flex-1">
              <div className="text-lg font-bold text-foreground">{provider.name}</div>
              <div className="text-[13px] text-muted-foreground">{provider.specialty}</div>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <span className="size-[7px] rounded-full" style={{ background: providerStatusColor[provider.status] }} />
              <span className="text-[11.5px] font-semibold" style={{ color: providerStatusColor[provider.status] }}>
                {providerStatusLabel(provider.status, t)}
              </span>
            </div>
          </div>

          <ProgressBarRow
            label={t.providers.todaysWorkload}
            pct={provider.workloadPct}
            valueLabel={provider.workloadLabel}
            color={provider.workloadPct >= 95 ? "oklch(0.6 0.13 40)" : "oklch(0.55 0.12 250)"}
          />

          <div>
            <div className="mb-2 text-[13px] font-bold text-foreground">{t.providers.detailTodaySchedule}</div>
            {schedule.length === 0 ? (
              <p className="text-[12.5px] text-muted-foreground">{t.providers.detailNoAppointments}</p>
            ) : (
              <div className="flex max-h-52 flex-col gap-2 overflow-y-auto">
                {schedule.map((a) => (
                  <div key={a.id} className="flex items-center justify-between gap-2 rounded-lg border border-border/60 px-3 py-2">
                    <div className="min-w-0">
                      <div className="truncate text-[13px] font-semibold text-foreground/90">{a.patientName}</div>
                      <div className="text-[11.5px] text-muted-foreground">{a.time} · {t.visitTypes[a.type] ?? a.type}</div>
                    </div>
                    <StatusBadge status={a.status} />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-end border-t border-border pt-3.5">
            <Button variant="outline" onClick={() => setEditOpen(true)}>{t.common.edit}</Button>
          </div>
        </DialogContent>
      </Dialog>
      <EditProviderDialog provider={provider} open={editOpen} onOpenChange={setEditOpen} />
    </>
  );
}
