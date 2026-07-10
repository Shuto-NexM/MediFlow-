"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Plus, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { useLocale, format } from "@/lib/i18n/locale-context";
import { getWaitlist } from "@/features/mediflow/mock/waitlist";
import { useMediflowStore } from "@/features/mediflow/mediflow-store";
import { PriorityBadge } from "@/features/mediflow/components/ui/status-badge";
import { PillFilter } from "@/features/mediflow/components/ui/filter-bar";
import { AddToWaitlistDialog } from "@/features/mediflow/components/waitlist/add-to-waitlist-dialog";
import { OfferSlotDialog } from "@/features/mediflow/components/waitlist/offer-slot-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { SortableHeader, type SortDir } from "@/features/mediflow/components/ui/sortable-header";
import { cn } from "@/lib/utils";
import type { Priority, WaitlistEntry } from "@/features/mediflow/types";

const PRIORITY_RANK: Record<Priority, number> = { low: 0, medium: 1, high: 2 };
type SortKey = "patient" | "priority" | "provider" | "dates";

function WaitlistPageContent() {
  const { locale, t } = useLocale();
  const searchParams = useSearchParams();
  const highlightId = searchParams.get("highlight");
  const { extraWaitlist, offeredWaitlistIds } = useMediflowStore();
  const [priorityFilter, setPriorityFilter] = useState<"all" | Priority>("all");
  const [offering, setOffering] = useState<WaitlistEntry | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>("priority");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const highlightRef = useRef<HTMLDivElement>(null);

  const waitlist = useMemo(() => [...extraWaitlist, ...getWaitlist(locale)], [extraWaitlist, locale]);
  const counts = {
    all: waitlist.length,
    high: waitlist.filter((w) => w.priority === "high").length,
    medium: waitlist.filter((w) => w.priority === "medium").length,
    low: waitlist.filter((w) => w.priority === "low").length,
  };

  function toggleSort(key: SortKey) {
    if (key === sortKey) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  }

  const filtered = useMemo(() => {
    const dir = sortDir === "asc" ? 1 : -1;
    const list = priorityFilter === "all" ? waitlist : waitlist.filter((w) => w.priority === priorityFilter);
    return [...list].sort((a, b) => {
      switch (sortKey) {
        case "priority":
          return (PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]) * dir;
        case "provider":
          return a.providerName.localeCompare(b.providerName) * dir;
        case "dates":
          return a.dates.localeCompare(b.dates) * dir;
        case "patient":
        default:
          return a.patientName.localeCompare(b.patientName) * dir;
      }
    });
  }, [waitlist, priorityFilter, sortKey, sortDir]);

  useEffect(() => {
    if (highlightId && highlightRef.current) {
      highlightRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [highlightId]);

  return (
    <div className="px-9 py-7 pb-16">
      <PageHeader
        className="border-b-0 px-0 pb-5 pt-0 sm:px-0"
        title={t.waitlist.title}
        description={t.waitlist.subtitle}
        actions={
          <AddToWaitlistDialog
            trigger={
              <Button size="lg" className="gap-1.5">
                <Plus className="size-4" /> {t.waitlist.addToWaitlist.replace("+ ", "")}
              </Button>
            }
          />
        }
      />

      <div className="mf-ai-card mb-5 flex items-center gap-3.5 rounded-2xl p-5">
        <div className="flex size-5 shrink-0 items-center justify-center rounded-[5px] bg-[oklch(0.6_0.13_180)]">
          <Sparkles className="size-3 text-white" />
        </div>
        <div className="text-[13.5px] leading-relaxed" style={{ color: "var(--mf-ai-card-text)" }}>
          <strong className="font-bold">{t.waitlist.aiBannerTitle}</strong> {t.waitlist.aiBannerText}
        </div>
      </div>

      <PillFilter
        className="mb-4"
        value={priorityFilter}
        onChange={(k) => setPriorityFilter(k as typeof priorityFilter)}
        options={[
          { key: "all", label: format(t.waitlist.filterAll, { n: counts.all }) },
          { key: "high", label: format(t.waitlist.filterHigh, { n: counts.high }) },
          { key: "medium", label: format(t.waitlist.filterMedium, { n: counts.medium }) },
          { key: "low", label: format(t.waitlist.filterLow, { n: counts.low }) },
        ]}
      />

      <div className="rounded-2xl border border-border bg-card px-6 py-1.5">
        <div className="overflow-x-auto">
          <div className="min-w-[720px]">
            <div className="grid grid-cols-[1.3fr_90px_1.1fr_1.3fr_1.6fr_110px] items-center border-b border-border px-1.5 py-3.5 text-[11.5px] font-semibold text-muted-foreground">
              <SortableHeader label={t.waitlist.colPatient} sortKey="patient" activeKey={sortKey} dir={sortDir} onSort={toggleSort} />
              <SortableHeader label={t.waitlist.colPriority} sortKey="priority" activeKey={sortKey} dir={sortDir} onSort={toggleSort} />
              <SortableHeader label={t.waitlist.colProvider} sortKey="provider" activeKey={sortKey} dir={sortDir} onSort={toggleSort} />
              <SortableHeader label={t.waitlist.colDates} sortKey="dates" activeKey={sortKey} dir={sortDir} onSort={toggleSort} />
              <div className="uppercase tracking-wide">{t.waitlist.colRecommendation}</div>
              <div />
            </div>

            {filtered.length === 0 && (
              <EmptyState title={t.common.noResults} description={t.common.noResultsDescription} className="py-10" />
            )}

            {filtered.map((w) => {
              const offered = offeredWaitlistIds.has(w.id);
              const isHighlighted = w.id === highlightId;
              return (
                <div
                  key={w.id}
                  ref={isHighlighted ? highlightRef : undefined}
                  className={cn(
                    "grid grid-cols-[1.3fr_90px_1.1fr_1.3fr_1.6fr_110px] items-center border-b border-border/60 px-1.5 py-3.5 transition-colors last:border-b-0 hover:bg-muted/40",
                    isHighlighted && "rounded-lg bg-accent/40 ring-1 ring-primary/40"
                  )}
                >
                  <div>
                    <div className="text-[13.5px] font-semibold text-foreground">{w.patientName}</div>
                    <div className="mt-0.5 text-xs text-muted-foreground">{w.service}</div>
                  </div>
                  <div><PriorityBadge priority={w.priority} /></div>
                  <div className="text-[13px] text-foreground/80">{w.providerName}</div>
                  <div className="text-[13px] text-foreground/80">{w.dates}</div>
                  <div className="rounded-lg px-2.5 py-2 text-[12.5px] leading-snug" style={{ background: "var(--mf-suggested-bg)", color: "var(--mf-suggested-fg)" }}>
                    {w.aiNote || "—"}
                  </div>
                  <div className="text-right">
                    <button
                      onClick={() => setOffering(w)}
                      disabled={offered}
                      className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
                    >
                      {offered ? "✓" : t.waitlist.offerSlot}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {offering && (
        <OfferSlotDialog entry={offering} open={!!offering} onOpenChange={(o) => !o && setOffering(null)} />
      )}
    </div>
  );
}

export default function WaitlistPage() {
  return (
    <Suspense fallback={null}>
      <WaitlistPageContent />
    </Suspense>
  );
}
