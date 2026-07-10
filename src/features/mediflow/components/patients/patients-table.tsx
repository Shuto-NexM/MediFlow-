"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EmptyState } from "@/components/shared/empty-state";
import { useLocale, localizedHref } from "@/lib/i18n/locale-context";
import { useLivePatients } from "@/features/mediflow/lib/use-patients";
import { priorityStyle } from "@/features/mediflow/mock/colors";
import { PatientAvatar } from "@/features/mediflow/components/ui/avatars";
import { SortableHeader, type SortDir } from "@/features/mediflow/components/ui/sortable-header";
import type { Patient } from "@/features/mediflow/types";

const RISK_STYLE: Record<Patient["noShowRisk"], { bg: string; fg: string }> = {
  low: priorityStyle("low"),
  moderate: priorityStyle("medium"),
  high: priorityStyle("high"),
};

const RISK_RANK: Record<Patient["noShowRisk"], number> = { low: 0, moderate: 1, high: 2 };

type SortKey = "name" | "phone" | "provider" | "lastVisit" | "nextAppointment" | "risk" | "status";

export function PatientsTable() {
  const { locale, t } = useLocale();
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  const patients = useLivePatients();

  function toggleSort(key: SortKey) {
    if (key === sortKey) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  }

  const filtered = useMemo(() => {
    const dir = sortDir === "asc" ? 1 : -1;
    return patients
      .filter((p) => statusFilter === "all" || p.status === statusFilter)
      .filter((p) => {
        const q = search.trim().toLowerCase();
        if (!q) return true;
        return p.name.toLowerCase().includes(q) || p.mrn.toLowerCase().includes(q);
      })
      .sort((a, b) => {
        switch (sortKey) {
          case "phone":
            return (a.phone || "").localeCompare(b.phone || "") * dir;
          case "provider":
            return (a.assignedProviderName || "").localeCompare(b.assignedProviderName || "") * dir;
          case "lastVisit":
            return a.lastVisit.localeCompare(b.lastVisit) * dir;
          case "nextAppointment":
            return (a.nextAppointment ?? "").localeCompare(b.nextAppointment ?? "") * dir;
          case "risk":
            return (RISK_RANK[a.noShowRisk] - RISK_RANK[b.noShowRisk]) * dir;
          case "status":
            return a.status.localeCompare(b.status) * dir;
          case "name":
          default:
            return a.name.localeCompare(b.name) * dir;
        }
      });
  }, [patients, search, statusFilter, sortKey, sortDir]);

  const riskLabel: Record<Patient["noShowRisk"], string> = {
    low: t.patients.riskLow,
    moderate: t.patients.riskModerate,
    high: t.patients.riskHigh,
  };
  const statusLabel: Record<Patient["status"], string> = {
    active: t.patients.statusActive,
    inactive: t.patients.statusInactive,
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2.5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.patients.searchPlaceholder}
            className="h-9 w-64 pl-8"
          />
        </div>
        <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v ?? "")}>
          <SelectTrigger className="h-9">
            <SelectValue placeholder={t.patients.allStatuses}>
              {(v: string) => ({ all: t.patients.allStatuses, active: t.patients.statusActive, inactive: t.patients.statusInactive })[v] ?? v}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t.patients.allStatuses}</SelectItem>
            <SelectItem value="active">{t.patients.statusActive}</SelectItem>
            <SelectItem value="inactive">{t.patients.statusInactive}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="rounded-2xl border border-border bg-card px-6 py-1.5">
        <div className="overflow-x-auto">
          <div className="min-w-[820px]">
            <div className="grid grid-cols-[1.6fr_1fr_1.2fr_1fr_1fr_120px_100px] items-center border-b border-border px-1.5 py-3.5 text-[11.5px] font-semibold text-muted-foreground">
              <SortableHeader label={t.patients.colPatient} sortKey="name" activeKey={sortKey} dir={sortDir} onSort={toggleSort} />
              <SortableHeader label={t.patients.colPhone} sortKey="phone" activeKey={sortKey} dir={sortDir} onSort={toggleSort} />
              <SortableHeader label={t.patients.colProvider} sortKey="provider" activeKey={sortKey} dir={sortDir} onSort={toggleSort} />
              <SortableHeader label={t.patients.colLastVisit} sortKey="lastVisit" activeKey={sortKey} dir={sortDir} onSort={toggleSort} />
              <SortableHeader label={t.patients.colNextAppointment} sortKey="nextAppointment" activeKey={sortKey} dir={sortDir} onSort={toggleSort} />
              <SortableHeader label={t.patients.colRisk} sortKey="risk" activeKey={sortKey} dir={sortDir} onSort={toggleSort} />
              <SortableHeader label={t.patients.colStatus} sortKey="status" activeKey={sortKey} dir={sortDir} onSort={toggleSort} />
            </div>

            {filtered.length === 0 && (
              <EmptyState title={t.common.noResults} description={t.common.noResultsDescription} className="py-10" />
            )}

            {filtered.map((p) => {
              const risk = RISK_STYLE[p.noShowRisk];
              return (
                <div
                  key={p.id}
                  onClick={() => router.push(localizedHref(locale, `/patients/${p.id}`))}
                  className="grid cursor-pointer grid-cols-[1.6fr_1fr_1.2fr_1fr_1fr_120px_100px] items-center rounded-lg border-b border-border/60 px-1.5 py-3 text-[13px] transition-colors last:border-b-0 hover:bg-muted/50"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <PatientAvatar id={p.id} initials={p.initials} />
                    <div className="min-w-0">
                      <div className="truncate font-semibold text-foreground" title={p.name}>{p.name}</div>
                      <div className="text-[11.5px] text-muted-foreground">{p.dob} · {p.mrn}</div>
                    </div>
                  </div>
                  <div className="text-muted-foreground">{p.phone || "—"}</div>
                  <div className="truncate text-muted-foreground" title={p.assignedProviderName || undefined}>{p.assignedProviderName || "—"}</div>
                  <div className="text-muted-foreground">{p.lastVisit}</div>
                  <div className="text-muted-foreground">{p.nextAppointment ?? t.patients.none}</div>
                  <div>
                    <span className="inline-flex rounded-md px-2 py-1 text-[10.5px] font-bold uppercase tracking-wide" style={{ background: risk.bg, color: risk.fg }}>
                      {riskLabel[p.noShowRisk]}
                    </span>
                  </div>
                  <div>
                    <span className="inline-flex whitespace-nowrap rounded-full bg-muted px-2.5 py-1 text-[11.5px] font-semibold text-muted-foreground">
                      {statusLabel[p.status]}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
