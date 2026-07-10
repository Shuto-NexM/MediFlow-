"use client";

import Link from "next/link";
import { useLocale, format, localizedHref } from "@/lib/i18n/locale-context";
import { useLiveAppointments } from "@/features/mediflow/lib/use-appointments";
import { computeDashboardStats } from "@/features/mediflow/mock/appointments";
import { getProviders } from "@/features/mediflow/mock/providers";
import { getWaitlist } from "@/features/mediflow/mock/waitlist";
import { getDashboardTrend } from "@/features/mediflow/mock/reports";
import { getRecentActivity, getUpcomingProcedures, getDashboardAlerts } from "@/features/mediflow/mock/activityLogs";
import { getDashboardAiSummary } from "@/features/mediflow/mock/aiInsights";
import { providerStatusColor } from "@/features/mediflow/mock/colors";
import { KpiCard, MiniStat } from "@/features/mediflow/components/ui/kpi-card";
import { StatusBadge } from "@/features/mediflow/components/ui/status-badge";
import { PatientAvatar, ProviderAvatar } from "@/features/mediflow/components/ui/avatars";
import { AIInsightCard } from "@/features/mediflow/components/ui/ai-insight-card";
import { BarTrendChart, DonutStat, ProgressBarRow } from "@/features/mediflow/components/ui/charts";
import { NewAppointmentDialog } from "@/features/mediflow/components/appointments/appointment-dialogs";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { providerStatusLabel } from "@/features/mediflow/lib/labels";

export default function DashboardPage() {
  const { locale, t } = useLocale();
  const today = useLiveAppointments("today");
  const stats = computeDashboardStats(today);
  const providers = getProviders(locale);
  const waitlist = getWaitlist(locale);
  const trend = getDashboardTrend(locale);
  const activity = getRecentActivity(locale);
  const procedures = getUpcomingProcedures(locale);
  const alerts = getDashboardAlerts(locale);
  const alertColor: Record<string, string> = {
    danger: "oklch(0.6 0.14 40)",
    warning: "oklch(0.55 0.1 80)",
    info: "oklch(0.6 0.13 200)",
  };

  const schedule = today.slice(0, 6);
  const occupiedRooms = 9;
  const totalRooms = 13;
  const occupancyPct = Math.round((occupiedRooms / totalRooms) * 100);

  return (
    <div className="px-9 py-7 pb-16">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <div className="text-[23px] font-bold tracking-tight text-foreground">{t.dashboard.greeting}</div>
          <div className="mt-1 text-sm text-muted-foreground">{t.dashboard.dateLine}</div>
        </div>
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-2 rounded-[10px] border border-border bg-card px-3.5 py-2 text-[13px] text-muted-foreground">
            <span className="size-[7px] rounded-full bg-[oklch(0.68_0.15_150)]" />
            {t.dashboard.clinicOpen}
          </div>
          <NewAppointmentDialog
            trigger={
              <Button size="lg" className="gap-1.5">
                <Plus className="size-4" /> {t.dashboard.newAppointment.replace("+ ", "")}
              </Button>
            }
          />
        </div>
      </div>

      <div className="mb-3.5 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard
          label={t.dashboard.kpiAppointments}
          value={String(stats.totalToday)}
          sub={t.dashboard.kpiAppointmentsSub}
          trend="↑ +9.7%"
          dotColor="oklch(0.55 0.12 250)"
        />
        <KpiCard
          label={t.dashboard.kpiCheckedIn}
          value={String(stats.checkedIn)}
          sub={t.dashboard.kpiCheckedInSub}
          trend={`↑ ${Math.round((stats.checkedIn / Math.max(1, stats.totalToday)) * 100)}%`}
          dotColor="oklch(0.68 0.13 165)"
        />
        <KpiCard
          label={t.dashboard.kpiAvailable}
          value={String(stats.availableSlots)}
          sub={t.dashboard.kpiAvailableSub}
          trend="• Open"
          dotColor="oklch(0.72 0.1 200)"
        />
        <KpiCard
          label={t.dashboard.kpiCancelled}
          value={String(stats.cancelledOrNoShow)}
          sub={t.dashboard.kpiCancelledSub}
          trend="↓ -2"
          trendPositive={false}
          dotColor="oklch(0.65 0.14 40)"
        />
      </div>

      <div className="mb-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MiniStat label={t.dashboard.analyticsWaitTime} value="11 min" iconBg="oklch(0.94 0.03 250)" iconColor="oklch(0.55 0.12 250)" />
        <MiniStat label={t.dashboard.analyticsSatisfaction} value="4.8 / 5" iconBg="oklch(0.94 0.03 165)" iconColor="oklch(0.55 0.12 165)" iconRadius="50%" />
        <MiniStat label={t.dashboard.analyticsRevenue} value="$8,420" iconBg="oklch(0.94 0.03 90)" iconColor="oklch(0.6 0.12 80)" />
        <MiniStat label={t.dashboard.analyticsRooms} value="9 / 13" iconBg="oklch(0.94 0.03 200)" iconColor="oklch(0.55 0.1 200)" />
      </div>

      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[1.7fr_1fr]">
        <div className="flex min-w-0 flex-col gap-4">
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="mb-4.5 flex items-center justify-between">
              <div className="text-[15px] font-bold text-foreground">{t.dashboard.trendsTitle}</div>
              <div className="text-[12.5px] text-muted-foreground">{t.dashboard.trendsSubtitle}</div>
            </div>
            <BarTrendChart bars={trend} />
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 pb-3">
            <div className="mb-3.5 flex items-center justify-between">
              <div className="text-[15px] font-bold text-foreground">{t.dashboard.scheduleTitle}</div>
              <Link href={localizedHref(locale, "/appointments")} className="text-[12.5px] font-semibold text-primary hover:underline">{t.common.viewAll} →</Link>
            </div>
            <div className="overflow-x-auto">
              <div className="min-w-[560px]">
                <div className="grid grid-cols-[64px_1.4fr_1fr_1fr_110px_70px] border-b border-border px-1.5 pb-2.5 text-[11.5px] font-semibold uppercase tracking-wide text-muted-foreground">
                  <div>{t.dashboard.colTime}</div>
                  <div>{t.dashboard.colPatient}</div>
                  <div>{t.dashboard.colProvider}</div>
                  <div>{t.dashboard.colType}</div>
                  <div>{t.dashboard.colStatus}</div>
                  <div>{t.dashboard.colRoom}</div>
                </div>
                {schedule.map((row) => (
                  <div key={row.id} className="grid grid-cols-[64px_1.4fr_1fr_1fr_110px_70px] items-center border-b border-border/60 px-1.5 py-3 text-[13px] last:border-b-0">
                    <div className="font-semibold text-foreground/90">{row.time}</div>
                    <div className="flex min-w-0 items-center gap-2.5">
                      <PatientAvatar id={row.patientId} initials={row.patientName.split(" ").map((n) => n[0]).join("").slice(0, 2)} size="sm" />
                      <span className="truncate font-semibold text-foreground">{row.patientName}</span>
                    </div>
                    <div className="text-muted-foreground">{row.providerName}</div>
                    <div className="text-muted-foreground">{t.visitTypes[row.type] ?? row.type}</div>
                    <div><StatusBadge status={row.status} /></div>
                    <div className="text-muted-foreground">{row.room}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="mb-3.5 text-[15px] font-bold text-foreground">{t.dashboard.proceduresTitle}</div>
            {procedures.map((p, i) => (
              <div key={i} className="flex items-center justify-between border-b border-border/60 py-2.5 last:border-b-0">
                <div>
                  <div className="text-[13px] font-semibold text-foreground/90">{p.name}</div>
                  <div className="mt-0.5 text-xs text-muted-foreground">{p.provider} · {p.room}</div>
                </div>
                <div className="text-[12.5px] font-semibold text-foreground/80">{p.time}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          <AIInsightCard title={t.dashboard.aiSummaryTitle}>{getDashboardAiSummary(locale)}</AIInsightCard>

          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="mb-3.5 text-sm font-bold text-foreground">{t.dashboard.providerAvailabilityTitle}</div>
            <div className="flex flex-col gap-3.5">
              {providers.slice(0, 4).map((p) => (
                <div key={p.id} className="flex items-center gap-2.5">
                  <ProviderAvatar id={p.id} initials={p.initials} />
                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] font-semibold text-foreground/90">{p.name}</div>
                    <div className="text-[11.5px] text-muted-foreground">{p.specialty}</div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <span className="size-1.5 rounded-full" style={{ background: providerStatusColor[p.status] }} />
                    <span className="text-[11.5px] font-semibold" style={{ color: providerStatusColor[p.status] }}>
                      {providerStatusLabel(p.status, t)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="mb-3.5 flex items-center justify-between">
              <div className="text-sm font-bold text-foreground">{t.dashboard.waitlistTitle}</div>
              <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">
                {format(t.dashboard.waitlistCount, { n: waitlist.length })}
              </span>
            </div>
            <div className="flex flex-col gap-3">
              {waitlist.slice(0, 3).map((w) => (
                <div key={w.id} className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[13px] font-semibold text-foreground/90">{w.patientName}</div>
                    <div className="mt-0.5 text-[11.5px] text-muted-foreground">{w.service} · {w.providerName}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="mb-3.5 text-sm font-bold text-foreground">{t.dashboard.alertsTitle}</div>
            <div className="flex flex-col gap-3">
              {alerts.map((a, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full" style={{ background: alertColor[a.colorKey] }} />
                  <div className="text-[12.5px] leading-relaxed text-foreground/80">{a.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[1.3fr_0.85fr_0.85fr]">
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="mb-3.5 text-sm font-bold text-foreground">{t.dashboard.activityTitle}</div>
          <div className="flex flex-col gap-3">
            {activity.map((ev, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-14 shrink-0 text-[11.5px] text-muted-foreground">{ev.time}</div>
                <span className="size-[5px] shrink-0 rounded-full bg-muted-foreground/50" />
                <div className="text-[13px] text-foreground/85">{ev.text}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center rounded-2xl border border-border bg-card p-5">
          <div className="mb-1.5 self-start text-sm font-bold text-foreground">{t.dashboard.occupancyTitle}</div>
          <DonutStat degrees={occupancyPct * 3.6} centerValue={`${occupancyPct}%`} centerLabel={t.dashboard.occupied} footer={format(t.dashboard.roomsInUse, { used: occupiedRooms, total: totalRooms })} />
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="mb-3.5 text-sm font-bold text-foreground">{t.dashboard.utilizationTitle}</div>
          <div className="flex flex-col gap-3">
            {providers.slice(0, 4).map((p) => (
              <ProgressBarRow key={p.id} label={p.name} pct={p.workloadPct} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
