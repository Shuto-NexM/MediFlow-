"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale, format } from "@/lib/i18n/locale-context";
import { WEEK_START_ISO } from "@/features/mediflow/mock/appointments";
import { SegmentedFilter } from "@/features/mediflow/components/ui/filter-bar";
import { NewAppointmentDialog } from "@/features/mediflow/components/appointments/appointment-dialogs";
import { WeekView, DayView, MonthView, ProviderScheduleView } from "@/features/mediflow/components/calendar/calendar-views";

type ViewKey = "day" | "week" | "month" | "provider";
const VIEW_KEYS: ViewKey[] = ["day", "week", "month", "provider"];

const MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_JA = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"];

function weekRangeLabel(locale: string): string {
  const start = new Date(WEEK_START_ISO + "T00:00:00Z");
  const end = new Date(start);
  end.setUTCDate(end.getUTCDate() + 6);
  const months = locale === "ja" ? MONTHS_JA : MONTHS_EN;
  if (locale === "ja") {
    return `${months[start.getUTCMonth()]}${start.getUTCDate()}日 – ${months[end.getUTCMonth()]}${end.getUTCDate()}日, ${end.getUTCFullYear()}`;
  }
  return `${months[start.getUTCMonth()]} ${start.getUTCDate()} – ${end.getUTCDate()}, ${end.getUTCFullYear()}`;
}

function CalendarPageContent() {
  const { locale, t } = useLocale();
  const searchParams = useSearchParams();
  const initialView = searchParams.get("view") as ViewKey | null;
  const highlightProviderId = searchParams.get("provider") ?? undefined;
  const [view, setView] = useState<ViewKey>(initialView && VIEW_KEYS.includes(initialView) ? initialView : "week");

  const legend = [
    { label: t.calendar.legendInternalMedicine, color: "oklch(0.55 0.13 250)" },
    { label: t.calendar.legendCardiology, color: "oklch(0.6 0.12 180)" },
    { label: t.calendar.legendDermatology, color: "oklch(0.65 0.13 80)" },
    { label: t.calendar.legendOther, color: "oklch(0.65 0.012 255)" },
  ];

  return (
    <div className="px-9 py-7 pb-16">
      <div className="mb-4.5 flex items-start justify-between gap-4">
        <div>
          <div className="text-[22px] font-bold tracking-tight text-foreground">{t.calendar.title}</div>
          <div className="mt-1 text-[13.5px] text-muted-foreground">{format(t.calendar.weekOf, { range: weekRangeLabel(locale) })}</div>
        </div>
        <NewAppointmentDialog
          trigger={
            <Button size="lg" className="gap-1.5">
              <Plus className="size-4" /> {t.calendar.newAppointment.replace("+ ", "")}
            </Button>
          }
        />
      </div>

      <div className="mb-4 flex items-center justify-between">
        <SegmentedFilter
          options={[
            { key: "day", label: t.calendar.viewDay },
            { key: "week", label: t.calendar.viewWeek },
            { key: "month", label: t.calendar.viewMonth },
            { key: "provider", label: t.calendar.viewProvider },
          ]}
          value={view}
          onChange={(k) => setView(k as typeof view)}
        />
        <div className="flex items-center gap-3.5">
          {legend.map((l) => (
            <div key={l.label} className="flex items-center gap-1.5">
              <span className="size-2 rounded-[3px]" style={{ background: l.color }} />
              <span className="text-xs text-muted-foreground">{l.label}</span>
            </div>
          ))}
        </div>
      </div>

      {view === "week" && <WeekView />}
      {view === "day" && <DayView />}
      {view === "month" && <MonthView />}
      {view === "provider" && <ProviderScheduleView highlightProviderId={highlightProviderId} />}
    </div>
  );
}

export default function CalendarPage() {
  return (
    <Suspense fallback={null}>
      <CalendarPageContent />
    </Suspense>
  );
}
