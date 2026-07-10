"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLocale, format } from "@/lib/i18n/locale-context";
import {
  getReportKpis,
  getBookingTrend,
  getReportUtilization,
  getCancellationTrend,
  getOperationalKpis,
  NO_SHOW_RATE_DEG,
  NO_SHOW_RATE_PCT,
  NO_SHOW_RATE_PREV,
} from "@/features/mediflow/mock/reports";
import { BarTrendChart, DonutStat, ProgressBarRow, GroupedBarChart } from "@/features/mediflow/components/ui/charts";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export default function ReportsPage() {
  const { locale, t } = useLocale();
  const kpis = getReportKpis();
  const trend = getBookingTrend(locale);
  const utilization = getReportUtilization();
  const cancellation = getCancellationTrend(locale);
  const operational = getOperationalKpis();

  const rangeLabels: Record<string, string> = {
    "7d": t.reports.last7Days,
    "30d": t.reports.last30Days,
    "90d": t.reports.last90Days,
    ytd: t.reports.yearToDate,
  };
  const [range, setRange] = useState("30d");

  function onRangeChange(v: string | null) {
    const next = v ?? "30d";
    setRange(next);
    toast.success(format(t.reports.rangeChangedToast, { range: rangeLabels[next] }));
  }

  return (
    <div className="px-9 py-7 pb-16">
      <div className="mb-5.5 flex items-start justify-between gap-4">
        <div>
          <div className="text-[22px] font-bold tracking-tight text-foreground">{t.reports.title}</div>
          <div className="mt-1 text-[13.5px] text-muted-foreground">{t.reports.subtitle}</div>
        </div>
        <div className="flex gap-2">
          <Select value={range} onValueChange={onRangeChange}>
            <SelectTrigger className="h-11 w-[150px]">
              <SelectValue>{(v: string) => rangeLabels[v] ?? v}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">{t.reports.last7Days}</SelectItem>
              <SelectItem value="30d">{t.reports.last30Days}</SelectItem>
              <SelectItem value="90d">{t.reports.last90Days}</SelectItem>
              <SelectItem value="ytd">{t.reports.yearToDate}</SelectItem>
            </SelectContent>
          </Select>
          <Button size="lg" onClick={() => toast.success(t.reports.exportedToast)}>{t.reports.exportReport}</Button>
        </div>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.key} className="rounded-2xl border border-border bg-card p-5">
            <div className="text-[12.5px] font-semibold text-muted-foreground">{t.reports[k.key as keyof Dictionary["reports"]]}</div>
            <div className="mt-2 text-[26px] font-bold text-foreground">{k.value}</div>
            <div className={`mt-1.5 text-xs font-semibold ${k.positive ? "text-[oklch(0.55_0.13_165)]" : "text-[oklch(0.6_0.12_40)]"}`}>
              {format(t.reports.trendVsLastMonth, { trend: k.trend })}
            </div>
          </div>
        ))}
      </div>

      <div className="mb-4 grid grid-cols-1 items-start gap-4 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="mb-4.5 text-[15px] font-bold text-foreground">{t.reports.bookingTrendsTitle}</div>
          <BarTrendChart bars={trend} height={140} />
        </div>
        <div className="flex flex-col items-center rounded-2xl border border-border bg-card p-5">
          <div className="mb-1.5 self-start text-sm font-bold text-foreground">{t.reports.noShowRateTitle}</div>
          <DonutStat
            degrees={NO_SHOW_RATE_DEG}
            centerValue={NO_SHOW_RATE_PCT}
            centerLabel={t.reports.ofBookings}
            footer={format(t.reports.downFrom, { value: NO_SHOW_RATE_PREV })}
            size={120}
            color="oklch(0.62 0.14 40)"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="mb-4 text-[15px] font-bold text-foreground">{t.reports.providerUtilizationTitle}</div>
          <div className="flex flex-col gap-3.5">
            {utilization.map((u) => (
              <ProgressBarRow key={u.name} label={u.name} pct={u.pct} />
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="mb-4 text-[15px] font-bold text-foreground">{t.reports.operationalKpisTitle}</div>
          <div className="flex flex-col">
            {operational.map((o) => (
              <div key={o.key} className="flex items-center justify-between border-b border-border/60 py-2.5 last:border-b-0">
                <span className="text-[13px] text-muted-foreground">{t.reports[o.key as keyof Dictionary["reports"]]}</span>
                <span className="text-[13.5px] font-bold text-foreground">{o.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-border bg-card p-6">
        <div className="mb-4.5 flex items-center justify-between">
          <div className="text-[15px] font-bold text-foreground">{t.reports.cancellationTrendTitle}</div>
          <div className="flex items-center gap-3.5">
            <div className="flex items-center gap-1.5">
              <span className="size-2 rounded-[3px] bg-[oklch(0.6_0.13_250)]" />
              <span className="text-xs text-muted-foreground">{t.reports.legendCancelled}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="size-2 rounded-[3px] bg-[oklch(0.62_0.14_40)]" />
              <span className="text-xs text-muted-foreground">{t.reports.legendNoShow}</span>
            </div>
          </div>
        </div>
        <GroupedBarChart rows={cancellation.map((c) => ({ label: c.label, a: c.cancelHeight, b: c.noShowHeight }))} height={110} />
      </div>
    </div>
  );
}
