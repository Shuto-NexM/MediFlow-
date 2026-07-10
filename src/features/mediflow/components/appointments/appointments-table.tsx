"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { MoreHorizontal, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EmptyState } from "@/components/shared/empty-state";
import { cn } from "@/lib/utils";
import { useLocale, format } from "@/lib/i18n/locale-context";
import { useMediflowStore } from "@/features/mediflow/mediflow-store";
import { useLiveAppointments } from "@/features/mediflow/lib/use-appointments";
import { getProviders } from "@/features/mediflow/mock/providers";
import { StatusBadge } from "@/features/mediflow/components/ui/status-badge";
import { PatientAvatar } from "@/features/mediflow/components/ui/avatars";
import { SegmentedFilter } from "@/features/mediflow/components/ui/filter-bar";
import { SortableHeader, type SortDir } from "@/features/mediflow/components/ui/sortable-header";
import {
  EditAppointmentDialog,
  CancelAppointmentDialog,
} from "@/features/mediflow/components/appointments/appointment-dialogs";
import type { Appointment, AppointmentStatus } from "@/features/mediflow/types";
import { TODAY_ISO } from "@/features/mediflow/mock/appointments";

function addDays(iso: string, days: number): string {
  const d = new Date(iso + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

const TOMORROW_ISO = addDays(TODAY_ISO, 1);

const STATUS_OPTIONS: AppointmentStatus[] = ["confirmed", "checked_in", "in_progress", "waiting", "completed", "cancelled", "no_show"];

type SortKey = "time" | "patient" | "provider" | "type" | "status" | "room";

export function AppointmentsTable() {
  const { locale, t } = useLocale();
  const { cancelAppointment } = useMediflowStore();
  const providers = getProviders(locale);
  const searchParams = useSearchParams();
  const dateParam = searchParams.get("date");
  const highlightId = searchParams.get("highlight");
  const highlightRef = useRef<HTMLDivElement>(null);

  const [dateFilter, setDateFilter] = useState<"today" | "tomorrow" | "week">(
    dateParam === "tomorrow" || dateParam === "week" ? dateParam : "today"
  );
  const [providerFilter, setProviderFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [editingAppt, setEditingAppt] = useState<Appointment | null>(null);
  const [cancelingAppt, setCancelingAppt] = useState<Appointment | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>("time");
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  const base = dateFilter === "today" ? "today" : dateFilter === "tomorrow" ? { date: TOMORROW_ISO } : "week";
  const appointments = useLiveAppointments(base);

  useEffect(() => {
    if (highlightId && highlightRef.current) {
      highlightRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [highlightId]);

  function toggleSort(key: SortKey) {
    if (key === sortKey) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  }

  const filtered = useMemo(() => {
    const dir = sortDir === "asc" ? 1 : -1;
    return appointments
      .filter((a) => providerFilter === "all" || a.providerId === providerFilter)
      .filter((a) => statusFilter === "all" || a.status === statusFilter)
      .filter((a) => !search.trim() || a.patientName.toLowerCase().includes(search.trim().toLowerCase()))
      .sort((a, b) => {
        switch (sortKey) {
          case "patient":
            return a.patientName.localeCompare(b.patientName) * dir;
          case "provider":
            return a.providerName.localeCompare(b.providerName) * dir;
          case "type":
            return (t.visitTypes[a.type] ?? a.type).localeCompare(t.visitTypes[b.type] ?? b.type) * dir;
          case "status":
            return t.status[a.status].localeCompare(t.status[b.status]) * dir;
          case "room":
            return a.room.localeCompare(b.room) * dir;
          case "time":
          default:
            return (a.startHour - b.startHour) * dir;
        }
      });
  }, [appointments, providerFilter, statusFilter, search, sortKey, sortDir, t]);

  function toggleSelect(id: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function bulkCancel() {
    selectedIds.forEach((id) => cancelAppointment(id));
    toast.success(format(t.appointments.cancelledToast, { patient: `${selectedIds.size}` }));
    setSelectedIds(new Set());
  }

  function bulkAction(label: string) {
    toast.info(label);
    setSelectedIds(new Set());
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2.5">
        <SegmentedFilter
          options={[
            { key: "today", label: t.appointments.filterToday },
            { key: "tomorrow", label: t.appointments.filterTomorrow },
            { key: "week", label: t.appointments.filterWeek },
          ]}
          value={dateFilter}
          onChange={(k) => setDateFilter(k as typeof dateFilter)}
        />
        <div className="h-5.5 w-px bg-border" />
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.appointments.searchPlaceholder}
            className="h-9 w-48 pl-8"
          />
        </div>
        <Select value={providerFilter} onValueChange={(v) => setProviderFilter(v ?? "")}>
          <SelectTrigger className="h-9">
            <SelectValue placeholder={t.appointments.allProviders}>
              {(v: string) => (v === "all" ? t.appointments.allProviders : providers.find((p) => p.id === v)?.name ?? v)}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t.appointments.allProviders}</SelectItem>
            {providers.map((p) => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v ?? "")}>
          <SelectTrigger className="h-9">
            <SelectValue placeholder={t.appointments.allStatuses}>
              {(v: string) => (v === "all" ? t.appointments.allStatuses : t.status[v as AppointmentStatus])}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t.appointments.allStatuses}</SelectItem>
            {STATUS_OPTIONS.map((s) => <SelectItem key={s} value={s}>{t.status[s]}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {selectedIds.size > 0 && (
        <div className="mb-3 flex items-center justify-between rounded-[11px] border border-accent bg-accent px-4 py-2.5">
          <div className="text-[13px] font-semibold text-accent-foreground">
            {format(t.appointments.selectedCount, { n: selectedIds.size })}
          </div>
          <div className="flex gap-2">
            <button onClick={() => bulkAction(t.appointments.reschedule)} className="rounded-lg border border-accent bg-card px-3.5 py-1.5 text-[12.5px] font-semibold text-accent-foreground">
              {t.appointments.reschedule}
            </button>
            <button onClick={() => bulkAction(t.appointments.sendReminder)} className="rounded-lg border border-accent bg-card px-3.5 py-1.5 text-[12.5px] font-semibold text-accent-foreground">
              {t.appointments.sendReminder}
            </button>
            <button onClick={bulkCancel} className="rounded-lg border border-accent bg-card px-3.5 py-1.5 text-[12.5px] font-semibold text-destructive">
              {t.appointments.cancel}
            </button>
          </div>
        </div>
      )}

      <div className="rounded-2xl border border-border bg-card px-6 py-1.5">
        <div className="overflow-x-auto">
          <div className="min-w-[880px]">
            <div className="grid grid-cols-[28px_60px_1.3fr_1.1fr_1.1fr_120px_56px_1.2fr_32px] items-center border-b border-border px-1.5 py-3.5 text-[11.5px] font-semibold text-muted-foreground">
              <div />
              <SortableHeader label={t.appointments.colTime} sortKey="time" activeKey={sortKey} dir={sortDir} onSort={toggleSort} />
              <SortableHeader label={t.appointments.colPatient} sortKey="patient" activeKey={sortKey} dir={sortDir} onSort={toggleSort} />
              <SortableHeader label={t.appointments.colProvider} sortKey="provider" activeKey={sortKey} dir={sortDir} onSort={toggleSort} />
              <SortableHeader label={t.appointments.colType} sortKey="type" activeKey={sortKey} dir={sortDir} onSort={toggleSort} />
              <SortableHeader label={t.appointments.colStatus} sortKey="status" activeKey={sortKey} dir={sortDir} onSort={toggleSort} />
              <SortableHeader label={t.appointments.colRoom} sortKey="room" activeKey={sortKey} dir={sortDir} onSort={toggleSort} />
              <div className="uppercase tracking-wide">{t.appointments.colNotes}</div>
              <div />
            </div>

            {filtered.length === 0 && (
              <EmptyState title={t.common.noResults} description={t.common.noResultsDescription} className="py-10" />
            )}

            {filtered.map((row) => {
              const selected = selectedIds.has(row.id);
              return (
                <div
                  key={row.id}
                  ref={row.id === highlightId ? highlightRef : undefined}
                  onClick={() => setEditingAppt(row)}
                  className={cn(
                    "grid cursor-pointer grid-cols-[28px_60px_1.3fr_1.1fr_1.1fr_120px_56px_1.2fr_32px] items-center rounded-lg border-b border-border/60 px-1.5 py-3 text-[13px] transition-colors last:border-b-0 hover:bg-muted/50",
                    row.id === highlightId && "bg-accent/40 ring-1 ring-primary/40"
                  )}
                >
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleSelect(row.id); }}
                    className="flex size-[15px] items-center justify-center rounded border"
                    style={{
                      borderColor: selected ? "var(--primary)" : "var(--border)",
                      background: selected ? "var(--primary)" : "transparent",
                    }}
                    aria-label="select row"
                  />
                  <div className="font-semibold text-foreground/90">{row.time}</div>
                  <div className="flex min-w-0 items-center gap-2.5">
                    <PatientAvatar id={row.patientId} initials={row.patientName.split(" ").map((n) => n[0]).join("").slice(0, 2)} size="sm" />
                    <span className="truncate font-semibold text-foreground" title={row.patientName}>{row.patientName}</span>
                  </div>
                  <div className="text-muted-foreground">{row.providerName}</div>
                  <div className="text-muted-foreground">{t.visitTypes[row.type] ?? row.type}</div>
                  <div><StatusBadge status={row.status} /></div>
                  <div className="text-muted-foreground">{row.room}</div>
                  <div className="truncate text-[12.5px] text-muted-foreground" title={row.notes || undefined}>{row.notes ?? "—"}</div>
                  <div onClick={(e) => e.stopPropagation()} className="flex justify-end">
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={
                          <button title={t.common.moreActions} className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground">
                            <MoreHorizontal className="size-4" />
                          </button>
                        }
                      />
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setEditingAppt(row)}>{t.common.edit}</DropdownMenuItem>
                        <DropdownMenuItem variant="destructive" onClick={() => setCancelingAppt(row)}>
                          {t.appointments.cancel}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {editingAppt && (
        <EditAppointmentDialog
          appointment={editingAppt}
          open={!!editingAppt}
          onOpenChange={(o) => !o && setEditingAppt(null)}
        />
      )}
      {cancelingAppt && (
        <CancelAppointmentDialog
          appointment={cancelingAppt}
          open={!!cancelingAppt}
          onOpenChange={(o) => !o && setCancelingAppt(null)}
        />
      )}
    </div>
  );
}
