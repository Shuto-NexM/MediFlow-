"use client";

import { useState } from "react";
import Link from "next/link";
import { FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale, localizedHref, format } from "@/lib/i18n/locale-context";
import { getPatientDetail } from "@/features/mediflow/mock/patients";
import { useLivePatient } from "@/features/mediflow/lib/use-patients";
import { PatientAvatar } from "@/features/mediflow/components/ui/avatars";
import { AIInsightCard } from "@/features/mediflow/components/ui/ai-insight-card";
import { SegmentedFilter } from "@/features/mediflow/components/ui/filter-bar";
import { NewAppointmentDialog } from "@/features/mediflow/components/appointments/appointment-dialogs";
import { EditPatientDialog } from "@/features/mediflow/components/patients/edit-patient-dialog";
import { priorityStyle, statusStyle } from "@/features/mediflow/mock/colors";
import { EmptyState } from "@/components/shared/empty-state";
import type { Patient } from "@/features/mediflow/types";

const RISK_STYLE: Record<Patient["noShowRisk"], { bg: string; fg: string }> = {
  low: priorityStyle("low"),
  moderate: priorityStyle("medium"),
  high: priorityStyle("high"),
};

const TIMELINE_COLOR: Record<string, string> = {
  appointment: "var(--mf-timeline-appointment-dot)",
  labwork: "var(--mf-timeline-labwork-dot)",
  medication: "var(--mf-timeline-medication-dot)",
  diagnosis: "var(--mf-timeline-diagnosis-dot)",
  followup: "var(--mf-timeline-followup-dot)",
};
const TIMELINE_TAG_BG: Record<string, string> = {
  appointment: "var(--mf-timeline-appointment-bg)",
  labwork: "var(--mf-timeline-labwork-bg)",
  medication: "var(--mf-timeline-medication-bg)",
  diagnosis: "var(--mf-timeline-diagnosis-bg)",
  followup: "var(--mf-timeline-followup-bg)",
};
const TIMELINE_TAG_TEXT: Record<string, string> = {
  appointment: "var(--mf-timeline-appointment-fg)",
  labwork: "var(--mf-timeline-labwork-fg)",
  medication: "var(--mf-timeline-medication-fg)",
  diagnosis: "var(--mf-timeline-diagnosis-fg)",
  followup: "var(--mf-timeline-followup-fg)",
};

const COMM_STYLE: Record<string, { bg: string; fg: string }> = {
  SMS: statusStyle("checked_in"),
  Email: statusStyle("completed"),
  Call: statusStyle("in_progress"),
};

type TabKey = "overview" | "history" | "notes" | "insurance" | "documents" | "timeline" | "communication";

export function PatientDetailView({ id }: { id: string }) {
  const { locale, t } = useLocale();
  const [tab, setTab] = useState<TabKey>("overview");
  const [editOpen, setEditOpen] = useState(false);

  const patient = useLivePatient(id);
  const detail = getPatientDetail(locale, id);

  if (!patient) {
    return (
      <div className="px-9 py-7">
        <EmptyState title={t.common.noResults} description={t.common.noResultsDescription} />
      </div>
    );
  }

  const risk = RISK_STYLE[patient.noShowRisk];
  const riskLabel = { low: t.patients.riskLow, moderate: t.patients.riskModerate, high: t.patients.riskHigh }[patient.noShowRisk];

  const tabs: { key: TabKey; label: string }[] = [
    { key: "overview", label: t.patientDetail.tabOverview },
    { key: "history", label: t.patientDetail.tabHistory },
    { key: "notes", label: t.patientDetail.tabNotes },
    { key: "insurance", label: t.patientDetail.tabInsurance },
    { key: "documents", label: t.patientDetail.tabDocuments },
    { key: "timeline", label: t.patientDetail.tabTimeline },
    { key: "communication", label: t.patientDetail.tabCommunication },
  ];

  return (
    <div className="px-9 py-6 pb-16">
      <div className="mb-3.5 text-[12.5px] text-muted-foreground">
        <Link href={localizedHref(locale, "/patients")} className="hover:text-foreground">{t.patientDetail.breadcrumb}</Link>
        {"  /  "}
        <span className="font-semibold text-foreground/80">{patient.name}</span>
      </div>

      <div className="mb-4 flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6">
        <div className="flex items-center gap-4">
          <PatientAvatar id={patient.id} initials={patient.initials} size="lg" />
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="text-xl font-bold tracking-tight text-foreground">{patient.name}</div>
              <span className="rounded-full px-2.5 py-1 text-[11.5px] font-bold" style={{ background: patient.status === "active" ? statusStyle("completed").bg : statusStyle("confirmed").bg, color: patient.status === "active" ? statusStyle("completed").fg : statusStyle("confirmed").fg }}>
                {patient.status === "active" ? t.patients.statusActive : t.patients.statusInactive}
              </span>
              <span className="rounded-full px-2.5 py-1 text-[11.5px] font-bold" style={{ background: risk.bg, color: risk.fg }}>
                {riskLabel} {t.patients.colRisk}
              </span>
            </div>
            <div className="mt-1.5 text-[13px] text-muted-foreground">
              {patient.dob} ({patient.age || "—"}) · MRN {patient.mrn} · {patient.phone} · {patient.email}
            </div>
          </div>
        </div>
        <div className="flex shrink-0 gap-2.5">
          <Button variant="outline" size="lg" onClick={() => setEditOpen(true)}>{t.patientDetail.editPatient}</Button>
          <NewAppointmentDialog
            defaultPatientId={patient.id}
            trigger={<Button size="lg">{t.patientDetail.bookAppointment.replace("+ ", "")}</Button>}
          />
        </div>
      </div>

      <EditPatientDialog patient={patient} open={editOpen} onOpenChange={setEditOpen} />

      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[1.7fr_1fr]">
        <div className="min-w-0">
          <SegmentedFilter options={tabs.map((tb) => ({ key: tb.key, label: tb.label }))} value={tab} onChange={(k) => setTab(k as TabKey)} className="mb-4 flex-wrap" />

          {tab === "overview" && detail && (
            <div className="flex flex-col gap-4">
              <div className="rounded-2xl border border-border bg-card p-6">
                <div className="mb-3.5 text-[14.5px] font-bold text-foreground">{t.patientDetail.upcomingAppointments}</div>
                {detail.upcoming.length === 0 && <div className="text-sm text-muted-foreground">{t.patients.none}</div>}
                {detail.upcoming.map((u, i) => (
                  <div key={i} className="flex items-center justify-between border-b border-border/60 py-3 last:border-b-0">
                    <div>
                      <div className="text-[13.5px] font-semibold text-foreground/90">{u.date} · {u.time}</div>
                      <div className="mt-0.5 text-[12.5px] text-muted-foreground">
                        {format(t.patientDetail.upcomingLine, { type: t.visitTypes[u.type] ?? u.type, provider: u.provider })}
                      </div>
                    </div>
                    <span className="rounded-full bg-muted px-2.5 py-1 text-[11.5px] font-semibold text-muted-foreground">{u.status}</span>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl border border-border bg-card p-6">
                <div className="mb-3.5 text-[14.5px] font-bold text-foreground">{t.patientDetail.recentNotes}</div>
                {detail.notesPreview.map((n, i) => (
                  <div key={i} className="border-b border-border/60 py-3 last:border-b-0">
                    <div className="mb-1 text-[12.5px] font-semibold text-muted-foreground">{n.date} · {n.provider}</div>
                    <div className="text-[13.5px] leading-relaxed text-foreground/85">{n.text}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "history" && detail && (
            <div className="rounded-2xl border border-border bg-card p-6 pb-2">
              <div className="mb-3.5 text-[14.5px] font-bold text-foreground">{t.patientDetail.appointmentHistoryTitle}</div>
              <div className="overflow-x-auto">
                <div className="min-w-[420px]">
                  <div className="grid grid-cols-4 border-b border-border px-1 pb-2.5 text-[11.5px] font-semibold uppercase tracking-wide text-muted-foreground">
                    <div>{t.patientDetail.colDate}</div><div>{t.patientDetail.colProvider}</div><div>{t.patientDetail.colType}</div><div>{t.patientDetail.colOutcome}</div>
                  </div>
                  {detail.history.map((h, i) => {
                    const style = h.outcome === "completed" ? statusStyle("completed") : statusStyle("no_show");
                    return (
                      <div key={i} className="grid grid-cols-4 border-b border-border/60 px-1 py-3 text-[13px] last:border-b-0">
                        <div className="font-semibold text-foreground/90">{h.date}</div>
                        <div className="text-muted-foreground">{h.provider}</div>
                        <div className="text-muted-foreground">{t.visitTypes[h.type] ?? h.type}</div>
                        <div><span className="rounded-full px-2.5 py-1 text-[11.5px] font-semibold" style={{ background: style.bg, color: style.fg }}>{t.status[h.outcome === "completed" ? "completed" : "no_show"]}</span></div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {tab === "notes" && detail && (
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="mb-1.5 flex items-center justify-between">
                <div className="text-[14.5px] font-bold text-foreground">{t.patientDetail.medicalNotesTitle}</div>
                <span className="rounded-md bg-muted px-2 py-1 text-[11px] font-semibold text-muted-foreground">{t.patientDetail.demoDataOnly}</span>
              </div>
              {detail.notesFull.map((n, i) => (
                <div key={i} className="border-b border-border/60 py-3.5 last:border-b-0">
                  <div className="mb-1 text-[12.5px] font-semibold text-muted-foreground">{n.date} · {n.provider}</div>
                  <div className="text-[13.5px] leading-relaxed text-foreground/85">{n.text}</div>
                </div>
              ))}
            </div>
          )}

          {tab === "insurance" && (
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="mb-4 text-[14.5px] font-bold text-foreground">{t.patientDetail.insuranceInformationTitle}</div>
              <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                {[
                  [t.patientDetail.fieldProvider, patient.insurance.provider],
                  [t.patientDetail.fieldMemberId, patient.insurance.memberId],
                  [t.patientDetail.fieldGroupNumber, patient.insurance.groupNumber],
                  [t.patientDetail.fieldCoverage, patient.insurance.coverage],
                  [t.patientDetail.fieldCopay, patient.insurance.copay],
                  [t.patientDetail.fieldExpires, patient.insurance.expires],
                ].map(([label, value]) => (
                  <div key={label}>
                    <div className="mb-1 text-[11.5px] text-muted-foreground">{label}</div>
                    <div className="text-[13.5px] font-semibold text-foreground/90">{value || "—"}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "documents" && detail && (
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="mb-3.5 text-[14.5px] font-bold text-foreground">{t.patientDetail.documentsTitle}</div>
              {detail.documents.map((d, i) => (
                <div key={i} className="flex items-center gap-3 border-b border-border/60 py-3 last:border-b-0">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent">
                    <FileText className="size-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="text-[13px] font-semibold text-foreground/90">{d.name}</div>
                    <div className="mt-0.5 text-[11.5px] text-muted-foreground">{d.meta}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "timeline" && detail && (
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="mb-4 text-[14.5px] font-bold text-foreground">{t.patientDetail.timelineTitle}</div>
              <div className="flex flex-col">
                {detail.timeline.map((tl, i) => (
                  <div key={i} className="flex gap-3.5">
                    <div className="flex w-3 shrink-0 flex-col items-center">
                      <span className="mt-1 size-2.5 rounded-full" style={{ background: TIMELINE_COLOR[tl.colorKey] }} />
                      {i < detail.timeline.length - 1 && <span className="w-px flex-1 bg-border" />}
                    </div>
                    <div className="min-w-0 flex-1 pb-4.5">
                      <div className="flex items-center gap-2">
                        <span className="rounded-md px-2 py-1 text-[10.5px] font-bold uppercase tracking-wide" style={{ background: TIMELINE_TAG_BG[tl.colorKey], color: TIMELINE_TAG_TEXT[tl.colorKey] }}>
                          {tl.type}
                        </span>
                        <span className="text-xs font-semibold text-muted-foreground">{tl.date}</span>
                      </div>
                      <div className="mt-1.5 text-[13.5px] text-foreground/85">{tl.text}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "communication" && detail && (
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="mb-3.5 text-[14.5px] font-bold text-foreground">{t.patientDetail.communicationHistoryTitle}</div>
              {detail.communications.map((c, i) => {
                const style = COMM_STYLE[c.channel];
                return (
                  <div key={i} className="flex items-start gap-3 border-b border-border/60 py-3 last:border-b-0">
                    <span className="mt-0.5 shrink-0 rounded-md px-2 py-1 text-[10.5px] font-bold uppercase tracking-wide" style={{ background: style.bg, color: style.fg }}>
                      {c.channel}
                    </span>
                    <div className="flex-1">
                      <div className="text-[13px] text-foreground/85">{c.text}</div>
                      <div className="mt-1 text-[11.5px] text-muted-foreground">{c.date}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          {detail && <AIInsightCard title={t.patientDetail.aiSummaryTitle}>{detail.aiSummary}</AIInsightCard>}
          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="mb-3.5 text-sm font-bold text-foreground">{t.patientDetail.patientSummaryTitle}</div>
            <div className="flex flex-col gap-2.5">
              {[
                [t.patientDetail.fieldAssignedProvider, patient.assignedProviderName || "—"],
                [t.patientDetail.fieldLastVisit, patient.lastVisit],
                [t.patientDetail.fieldNextAppointment, patient.nextAppointment ?? t.patients.none],
                [t.patientDetail.fieldAddress, patient.address || "—"],
                [t.patientDetail.fieldEmergencyContact, patient.emergencyContact || "—"],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-3">
                  <span className="text-[12.5px] text-muted-foreground">{label}</span>
                  <span className="text-right text-[12.5px] font-semibold text-foreground/90">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
