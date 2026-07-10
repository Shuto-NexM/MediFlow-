"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useLocale } from "@/lib/i18n/locale-context";
import { useLiveAppointments } from "@/features/mediflow/lib/use-appointments";
import { useLiveProviders } from "@/features/mediflow/lib/use-providers";
import { visitTypeStyle } from "@/features/mediflow/mock/colors";
import { WEEK_DAY_ISOS, TODAY_ISO } from "@/features/mediflow/mock/appointments";
import { EditAppointmentDialog } from "@/features/mediflow/components/appointments/appointment-dialogs";
import { cn } from "@/lib/utils";
import type { Appointment } from "@/features/mediflow/types";

const DAY_LABELS_EN = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DAY_LABELS_JA = ["月", "火", "水", "木", "金", "土", "日"];
const HOURS = Array.from({ length: 10 }, (_, i) => 8 + i); // 8am - 5pm start hours

function hourLabel(h: number): string {
  const display = h > 12 ? h - 12 : h;
  return `${display} ${h >= 12 ? "PM" : "AM"}`;
}

function dateNum(iso: string): number {
  return parseInt(iso.slice(8, 10), 10);
}

function EventCard({ appt, onClick, compact }: { appt: Appointment; onClick: () => void; compact?: boolean }) {
  const { t } = useLocale();
  const style = visitTypeStyle(appt.type);
  return (
    <button
      onClick={onClick}
      className="flex w-full flex-col gap-0.5 overflow-hidden rounded-md border-l-[3px] p-1.5 text-left transition-transform hover:-translate-y-px hover:shadow-sm"
      style={{ background: style.bg, borderLeftColor: style.border }}
    >
      <div className="truncate text-[11.5px] font-bold" style={{ color: style.text }}>{appt.patientName}</div>
      {!compact && (
        <div className="truncate text-[10.5px]" style={{ color: style.sub }}>{appt.time} · {appt.providerName}</div>
      )}
      <span
        className="w-fit rounded-full px-1.5 py-px text-[9.5px] font-bold uppercase tracking-wide"
        style={{ background: style.tag, color: style.text }}
      >
        {t.visitTypes[appt.type] ?? appt.type}
      </span>
    </button>
  );
}

export function WeekView() {
  const { locale } = useLocale();
  const appointments = useLiveAppointments("week");
  const [editing, setEditing] = useState<Appointment | null>(null);
  const dayLabels = locale === "ja" ? DAY_LABELS_JA : DAY_LABELS_EN;

  const byDay = useMemo(() => {
    const map = new Map<string, Appointment[]>();
    for (const iso of WEEK_DAY_ISOS) map.set(iso, []);
    for (const a of appointments) {
      if (map.has(a.date)) map.get(a.date)!.push(a);
    }
    return map;
  }, [appointments]);

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="overflow-x-auto">
        <div className="min-w-[760px]">
          <div className="grid grid-cols-[60px_repeat(7,1fr)]">
            <div className="border-b border-r border-border" />
            {WEEK_DAY_ISOS.map((iso, i) => (
              <div key={iso} className="border-b border-r border-border/70 px-2 py-3 text-center last:border-r-0">
                <div className="text-[11.5px] font-semibold uppercase tracking-wide text-muted-foreground">{dayLabels[i]}</div>
                <div className={`mt-0.5 text-[15px] font-bold ${iso === TODAY_ISO ? "text-primary" : "text-foreground"}`}>
                  {dateNum(iso)}
                </div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-[60px_repeat(7,1fr)]">
            <div>
              {HOURS.map((h) => (
                <div key={h} className="flex h-[68px] items-start justify-end border-r border-t border-border/70 pr-2 pt-0.5 text-[11px] text-muted-foreground">
                  {hourLabel(h)}
                </div>
              ))}
            </div>
            {WEEK_DAY_ISOS.map((iso) => (
              <div key={iso} className="relative border-r border-border/50 last:border-r-0">
                {HOURS.map((h) => (
                  <div key={h} className="h-[68px] border-t border-border/50" />
                ))}
                {(byDay.get(iso) ?? [])
                  .filter((a) => a.startHour >= 8 && a.startHour < 18)
                  .map((a) => {
                    const top = (a.startHour - 8) * 68;
                    const height = Math.max(34, (a.durationMinutes / 60) * 68 - 4);
                    return (
                      <div key={a.id} className="absolute inset-x-1" style={{ top: top + 2, height }}>
                        <EventCard appt={a} onClick={() => setEditing(a)} />
                      </div>
                    );
                  })}
              </div>
            ))}
          </div>
        </div>
      </div>
      {editing && (
        <EditAppointmentDialog appointment={editing} open={!!editing} onOpenChange={(o) => !o && setEditing(null)} />
      )}
    </div>
  );
}

export function DayView({ dateIso = TODAY_ISO }: { dateIso?: string }) {
  const { t } = useLocale();
  const appointments = useLiveAppointments({ date: dateIso });
  const [editing, setEditing] = useState<Appointment | null>(null);
  const sorted = [...appointments].sort((a, b) => a.startHour - b.startHour);

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="overflow-x-auto">
        <div className="min-w-[420px] grid grid-cols-[70px_1fr]">
          <div>
            {HOURS.map((h) => (
              <div key={h} className="flex h-16 items-start justify-end border-r border-t border-border/70 pr-2 pt-0.5 text-[11px] text-muted-foreground">
                {hourLabel(h)}
              </div>
            ))}
          </div>
          <div className="relative">
            {HOURS.map((h) => (
              <div key={h} className="h-16 border-t border-border/50" />
            ))}
            {sorted
              .filter((a) => a.startHour >= 8 && a.startHour < 18)
              .map((a) => {
                const top = (a.startHour - 8) * 64;
                const height = Math.max(40, (a.durationMinutes / 60) * 64 - 4);
                return (
                  <div key={a.id} className="absolute inset-x-3" style={{ top: top + 2, height }}>
                    <button
                      onClick={() => setEditing(a)}
                      className="flex h-full w-full items-center justify-between gap-3 overflow-hidden rounded-lg border-l-4 px-3 text-left transition-transform hover:-translate-y-px hover:shadow-sm"
                      style={{ background: visitTypeStyle(a.type).bg, borderLeftColor: visitTypeStyle(a.type).border }}
                    >
                      <div className="min-w-0">
                        <div className="truncate text-[13px] font-bold" style={{ color: visitTypeStyle(a.type).text }}>{a.patientName}</div>
                        <div className="truncate text-[11.5px]" style={{ color: visitTypeStyle(a.type).sub }}>{a.time} · {a.providerName} · {t.visitTypes[a.type] ?? a.type}</div>
                      </div>
                      <span className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold" style={{ background: visitTypeStyle(a.type).tag, color: visitTypeStyle(a.type).text }}>
                        {a.room}
                      </span>
                    </button>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
      {editing && (
        <EditAppointmentDialog appointment={editing} open={!!editing} onOpenChange={(o) => !o && setEditing(null)} />
      )}
    </div>
  );
}

export function MonthView() {
  const { locale } = useLocale();
  const appointments = useLiveAppointments("week");
  const dayLabels = locale === "ja" ? DAY_LABELS_JA : DAY_LABELS_EN;

  const countByDate = useMemo(() => {
    const map = new Map<string, number>();
    for (const a of appointments) map.set(a.date, (map.get(a.date) ?? 0) + 1);
    return map;
  }, [appointments]);

  // Build a July 2026 grid (matches the fixed demo week). Monday-start.
  const firstOfMonth = new Date("2026-07-01T00:00:00Z");
  const firstWeekday = (firstOfMonth.getUTCDay() + 6) % 7; // 0=Mon
  const daysInMonth = 31;
  const cells: { day: number | null; iso: string | null }[] = [];
  for (let i = 0; i < firstWeekday; i++) cells.push({ day: null, iso: null });
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, iso: `2026-07-${d.toString().padStart(2, "0")}` });
  }
  while (cells.length % 7 !== 0) cells.push({ day: null, iso: null });

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="overflow-x-auto">
        <div className="min-w-[560px]">
          <div className="grid grid-cols-7">
            {dayLabels.map((l) => (
              <div key={l} className="border-b border-r border-border/70 py-2.5 text-center text-[11.5px] font-semibold uppercase tracking-wide text-muted-foreground last:border-r-0">
                {l}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {cells.map((c, i) => {
              const count = c.iso ? countByDate.get(c.iso) ?? 0 : 0;
              const isToday = c.iso === TODAY_ISO;
              return (
                <div key={i} className="min-h-[84px] border-b border-r border-border/50 p-2 last:border-r-0">
                  {c.day && (
                    <>
                      <div className={`text-[13px] font-semibold ${isToday ? "text-primary" : "text-foreground/80"}`}>{c.day}</div>
                      {count > 0 && (
                        <div className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-[10.5px] font-semibold text-accent-foreground">
                          {count}
                        </div>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProviderScheduleView({ highlightProviderId }: { highlightProviderId?: string } = {}) {
  const { t } = useLocale();
  const providers = useLiveProviders();
  const appointments = useLiveAppointments("today");
  const [editing, setEditing] = useState<Appointment | null>(null);
  const highlightRef = useRef<HTMLDivElement>(null);
  const startHour = 8;
  const endHour = 18;
  const totalHours = endHour - startHour;

  useEffect(() => {
    if (highlightProviderId && highlightRef.current) {
      highlightRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [highlightProviderId]);

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="overflow-x-auto">
        <div className="min-w-[760px]">
          <div className="grid grid-cols-[160px_1fr] border-b border-border">
            <div className="px-4 py-2.5 text-[11.5px] font-semibold uppercase tracking-wide text-muted-foreground">
              {t.nav.providers}
            </div>
            <div className="grid" style={{ gridTemplateColumns: `repeat(${totalHours}, 1fr)` }}>
              {Array.from({ length: totalHours }, (_, i) => startHour + i).map((h) => (
                <div key={h} className="border-l border-border/60 px-1 py-2.5 text-[11px] text-muted-foreground">
                  {hourLabel(h)}
                </div>
              ))}
            </div>
          </div>
          {providers.map((p) => {
            const rows = appointments.filter((a) => a.providerId === p.id);
            const isHighlighted = p.id === highlightProviderId;
            return (
              <div
                key={p.id}
                ref={isHighlighted ? highlightRef : undefined}
                className={cn(
                  "grid grid-cols-[160px_1fr] border-b border-border/60 last:border-b-0",
                  isHighlighted && "bg-accent/30 ring-1 ring-inset ring-primary/40"
                )}
              >
                <div className="flex items-center gap-2 px-4 py-3">
                  <span className="truncate text-[13px] font-semibold text-foreground/90">{p.name}</span>
                </div>
                <div className="relative" style={{ minHeight: 44 }}>
                  <div className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${totalHours}, 1fr)` }}>
                    {Array.from({ length: totalHours }, (_, i) => (
                      <div key={i} className="border-l border-border/40" />
                    ))}
                  </div>
                  {rows.map((a) => {
                    const left = ((a.startHour - startHour) / totalHours) * 100;
                    const width = Math.max(3, (a.durationMinutes / 60 / totalHours) * 100);
                    const style = visitTypeStyle(a.type);
                    return (
                      <button
                        key={a.id}
                        onClick={() => setEditing(a)}
                        className="absolute top-1.5 flex h-8 items-center overflow-hidden rounded-md border-l-[3px] px-1.5 text-[10.5px] font-semibold transition-transform hover:-translate-y-px"
                        style={{ left: `${left}%`, width: `${width}%`, background: style.bg, borderLeftColor: style.border, color: style.text }}
                      >
                        <span className="truncate">{a.patientName}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {editing && (
        <EditAppointmentDialog appointment={editing} open={!!editing} onOpenChange={(o) => !o && setEditing(null)} />
      )}
    </div>
  );
}
