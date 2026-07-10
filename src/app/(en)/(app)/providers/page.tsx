"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLocale } from "@/lib/i18n/locale-context";
import { getProviderStats } from "@/features/mediflow/mock/providers";
import { useLiveProviders } from "@/features/mediflow/lib/use-providers";
import { useMediflowStore } from "@/features/mediflow/mediflow-store";
import { providerStatusColor } from "@/features/mediflow/mock/colors";
import { providerStatusLabel } from "@/features/mediflow/lib/labels";
import { ProviderAvatar } from "@/features/mediflow/components/ui/avatars";
import { ProgressBarRow } from "@/features/mediflow/components/ui/charts";
import { AddProviderDialog } from "@/features/mediflow/components/providers/add-provider-dialog";
import { ProviderDetailDialog } from "@/features/mediflow/components/providers/provider-detail-dialog";
import { cn } from "@/lib/utils";
import type { Provider } from "@/features/mediflow/types";

function ProvidersPageContent() {
  const { locale, t } = useLocale();
  const searchParams = useSearchParams();
  const highlightId = searchParams.get("highlight");
  const { extraProviders } = useMediflowStore();
  const providers = useLiveProviders();
  const stats = getProviderStats(locale);
  const [selected, setSelected] = useState<Provider | null>(null);
  const [sortKey, setSortKey] = useState<"name" | "workload" | "appointments">("name");
  const highlightRef = useRef<HTMLButtonElement>(null);

  const summary = [
    { label: t.providers.summaryTotal, value: String(stats.total + extraProviders.length) },
    { label: t.providers.summaryAvailable, value: String(stats.available + extraProviders.length) },
    { label: t.providers.summaryInSession, value: String(stats.inSession) },
    { label: t.providers.summaryOnLeave, value: String(stats.onLeave) },
  ];

  const sortedProviders = useMemo(() => {
    const list = [...providers];
    if (sortKey === "workload") return list.sort((a, b) => b.workloadPct - a.workloadPct);
    if (sortKey === "appointments") return list.sort((a, b) => b.todayCount - a.todayCount);
    return list.sort((a, b) => a.name.localeCompare(b.name));
  }, [providers, sortKey]);

  useEffect(() => {
    if (highlightId && highlightRef.current) {
      highlightRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [highlightId]);

  return (
    <div className="px-9 py-7 pb-16">
      <PageHeader
        className="border-b-0 px-0 pb-5 pt-0 sm:px-0"
        title={t.providers.title}
        description={t.providers.subtitle}
        actions={
          <AddProviderDialog
            trigger={
              <Button size="lg" className="gap-1.5">
                <Plus className="size-4" /> {t.providers.addProvider.replace("+ ", "")}
              </Button>
            }
          />
        }
      />

      <div className="mb-5.5 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {summary.map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card p-5">
            <div className="text-[12.5px] font-semibold text-muted-foreground">{s.label}</div>
            <div className="mt-2 text-[26px] font-bold text-foreground">{s.value}</div>
          </div>
        ))}
      </div>

      <div className="mb-3.5 flex justify-end">
        <Select value={sortKey} onValueChange={(v) => setSortKey((v ?? "name") as typeof sortKey)}>
          <SelectTrigger className="h-9 w-[190px]">
            <SelectValue>{(v: string) => ({ name: t.providers.sortName, workload: t.providers.sortWorkload, appointments: t.providers.sortAppointments })[v] ?? v}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name">{t.providers.sortName}</SelectItem>
            <SelectItem value="workload">{t.providers.sortWorkload}</SelectItem>
            <SelectItem value="appointments">{t.providers.sortAppointments}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sortedProviders.map((p) => {
          const isHighlighted = p.id === highlightId;
          return (
            <button
              key={p.id}
              ref={isHighlighted ? highlightRef : undefined}
              onClick={() => setSelected(p)}
              className={cn(
                "card-hover flex flex-col gap-3.5 rounded-2xl border border-border bg-card p-5 text-left transition-colors hover:border-primary/30",
                isHighlighted && "ring-1 ring-primary/50"
              )}
            >
              <div className="flex items-center gap-3">
                <ProviderAvatar id={p.id} initials={p.initials} size="lg" />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[14.5px] font-bold text-foreground">{p.name}</div>
                  <div className="truncate text-[12.5px] text-muted-foreground">{p.specialty}</div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <span className="size-[7px] rounded-full" style={{ background: providerStatusColor[p.status] }} />
                  <span className="text-[11.5px] font-semibold" style={{ color: providerStatusColor[p.status] }}>
                    {providerStatusLabel(p.status, t)}
                  </span>
                </div>
              </div>

              <ProgressBarRow
                label={t.providers.todaysWorkload}
                pct={p.workloadPct}
                valueLabel={p.workloadLabel}
                color={p.workloadPct >= 95 ? "oklch(0.6 0.13 40)" : "oklch(0.55 0.12 250)"}
              />

              <div className="flex justify-between border-t border-border/60 pt-3 text-[12.5px]">
                <div>
                  <div className="mb-0.5 text-muted-foreground">{t.providers.appointmentsToday}</div>
                  <div className="text-sm font-bold text-foreground/90">{p.todayCount}</div>
                </div>
                <div className="text-right">
                  <div className="mb-0.5 text-muted-foreground">{t.providers.upcomingLeave}</div>
                  <div className="font-semibold text-foreground/80">{p.leave || t.providers.leaveNone}</div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {selected && (
        <ProviderDetailDialog provider={selected} open={!!selected} onOpenChange={(o) => !o && setSelected(null)} />
      )}
    </div>
  );
}

export default function ProvidersPage() {
  return (
    <Suspense fallback={null}>
      <ProvidersPageContent />
    </Suspense>
  );
}
