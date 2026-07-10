"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  FileText,
  CalendarDays,
  Calendar,
  Video,
  Users as UsersIcon,
  CreditCard,
  Wallet,
  MessageSquare,
  MessageCircle,
  Mail,
  ClipboardList,
  type LucideIcon,
} from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { useSearchParams } from "next/navigation";
import { useLocale, format } from "@/lib/i18n/locale-context";
import { useMediflowStore } from "@/features/mediflow/mediflow-store";
import { clinicInfo, getAppointmentTypes, businessHourSeeds, getBusinessHours, notifPrefSeeds, getNotifPrefs, getRoles, getLocalizationFields, regionalPrefSeeds } from "@/features/mediflow/mock/clinicSettings";
import { useLiveProviders } from "@/features/mediflow/lib/use-providers";
import { integrationSeeds, integrationToRecord } from "@/features/mediflow/mock/integrations";
import { billingSummary, getInvoices } from "@/features/mediflow/mock/billing";
import { ProviderAvatar } from "@/features/mediflow/components/ui/avatars";
import { AddProviderDialog } from "@/features/mediflow/components/providers/add-provider-dialog";
import { EditProviderDialog } from "@/features/mediflow/components/providers/edit-provider-dialog";
import { AddAppointmentTypeDialog } from "@/features/mediflow/components/settings/add-appointment-type-dialog";
import { ChangePlanDialog } from "@/features/mediflow/components/settings/change-plan-dialog";
import { cn } from "@/lib/utils";
import type { Provider } from "@/features/mediflow/types";

type SectionKey = "clinic" | "providers" | "apptTypes" | "hours" | "notifications" | "security" | "roles" | "integrations" | "billing" | "localization";

const INTEGRATION_ICON: Record<string, LucideIcon> = {
  "google-calendar": Calendar,
  "outlook-calendar": CalendarDays,
  zoom: Video,
  teams: UsersIcon,
  stripe: CreditCard,
  twilio: MessageSquare,
  "email-provider": Mail,
  "sms-gateway": MessageCircle,
  "ehr-system": ClipboardList,
  "payment-processing": Wallet,
};

const SECTION_KEYS: SectionKey[] = ["clinic", "providers", "apptTypes", "hours", "notifications", "security", "roles", "integrations", "billing", "localization"];

export function SettingsView() {
  const { locale, t } = useLocale();
  const store = useMediflowStore();
  const searchParams = useSearchParams();
  const initialSection = searchParams.get("section") as SectionKey | null;
  const [section, setSection] = useState<SectionKey>(
    initialSection && SECTION_KEYS.includes(initialSection) ? initialSection : "clinic"
  );
  const highlightId = searchParams.get("highlight");
  const [pendingIntegration, setPendingIntegration] = useState<{ id: string; name: string; connected: boolean } | null>(null);
  const [editingProvider, setEditingProvider] = useState<Provider | null>(null);
  const [changePlanOpen, setChangePlanOpen] = useState(false);

  const providers = useLiveProviders();
  const apptTypes = [...store.extraAppointmentTypes, ...getAppointmentTypes(locale)];
  const hours = getBusinessHours(locale);
  const notifPrefs = getNotifPrefs(locale);
  const roles = getRoles(locale);
  const localizationFields = getLocalizationFields(locale);
  const invoices = getInvoices(locale);

  const plans: Record<string, { name: string; price: string; desc: string }> = {
    starter: { name: t.settings.planStarterName, price: t.settings.planStarterPrice, desc: t.settings.planStarterDesc },
    professional: { name: t.settings.planProfessionalName, price: t.settings.planProfessionalPrice, desc: t.settings.planProfessionalDesc },
    enterprise: { name: t.settings.planEnterpriseName, price: t.settings.planEnterprisePrice, desc: t.settings.planEnterpriseDesc },
  };
  const activePlan = plans[store.currentPlanId];

  const sections: { key: SectionKey; label: string }[] = [
    { key: "clinic", label: t.settings.sectionClinic },
    { key: "providers", label: t.settings.sectionProviders },
    { key: "apptTypes", label: t.settings.sectionAppointmentTypes },
    { key: "hours", label: t.settings.sectionHours },
    { key: "notifications", label: t.settings.sectionNotifications },
    { key: "security", label: t.settings.sectionSecurity },
    { key: "roles", label: t.settings.sectionRoles },
    { key: "integrations", label: t.settings.sectionIntegrations },
    { key: "billing", label: t.settings.sectionBilling },
    { key: "localization", label: t.settings.sectionLocalization },
  ];

  function isHourOpen(day: string): boolean {
    const seed = businessHourSeeds.find((h) => h.day === day);
    return store.businessHourOverrides[day] ?? seed?.open ?? true;
  }

  function toggleHour(dayEn: string, dayLabel: string) {
    store.toggleBusinessHour(dayEn);
    toast.success(format(t.settings.hourToggledToast, { day: dayLabel }));
  }

  function isNotifOn(key: string): boolean {
    const seed = notifPrefSeeds.find((n) => n.key === key);
    return store.notifPrefOverrides[key] ?? seed?.on ?? true;
  }

  function toggleNotif(key: string, label: string) {
    store.toggleNotifPref(key);
    toast.success(format(t.settings.notifPrefToggledToast, { label }));
  }

  function toggleTwoFactor() {
    store.toggleTwoFactor();
    toast.success(store.twoFactorEnabled ? t.settings.twoFactorDisabledToast : t.settings.twoFactorEnabledToast);
  }

  function isConnected(id: string): boolean {
    const seed = integrationSeeds.find((i) => i.id === id);
    return store.integrationOverrides[id] ?? seed?.connected ?? false;
  }

  function confirmIntegrationToggle() {
    if (!pendingIntegration) return;
    store.toggleIntegration(pendingIntegration.id);
    toast.success(
      pendingIntegration.connected
        ? format(t.settings.disconnectedToast, { name: pendingIntegration.name })
        : format(t.settings.connectedToast, { name: pendingIntegration.name })
    );
    setPendingIntegration(null);
  }

  return (
    <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-[220px_1fr]">
      <div className="flex flex-col gap-0.5 rounded-2xl border border-border bg-card p-2.5">
        {sections.map((s) => (
          <button
            key={s.key}
            onClick={() => setSection(s.key)}
            className={cn(
              "rounded-[9px] px-3 py-2.5 text-left text-[13px] font-semibold transition-colors",
              section === s.key ? "bg-accent text-accent-foreground" : "text-foreground/70 hover:bg-muted"
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="min-w-0">
        {section === "clinic" && (
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="mb-4.5 text-[15px] font-bold text-foreground">{t.settings.sectionClinic}</div>
            <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
              <Field label={t.settings.clinicName} value={clinicInfo.name} />
              <Field label={t.settings.clinicPhone} value={clinicInfo.phone} />
              <Field label={t.settings.clinicAddress} value={clinicInfo.address} span />
              <Field label={t.settings.clinicEmail} value={clinicInfo.email} />
              <Field label={t.settings.clinicTimezone} value={clinicInfo.timezone} />
            </div>
          </div>
        )}

        {section === "providers" && (
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="mb-3.5 flex items-center justify-between">
              <div className="text-[15px] font-bold text-foreground">{t.settings.sectionProviders}</div>
              <AddProviderDialog trigger={<Button size="sm">{t.settings.addProvider.replace("+ ", "")}</Button>} />
            </div>
            {providers.map((p) => (
              <div key={p.id} className="flex items-center gap-3 border-b border-border/60 py-3 last:border-b-0">
                <ProviderAvatar id={p.id} initials={p.initials} size="sm" />
                <div className="flex-1">
                  <div className="text-[13.5px] font-semibold text-foreground/90">{p.name}</div>
                  <div className="text-xs text-muted-foreground">{p.specialty}</div>
                </div>
                <button onClick={() => setEditingProvider(p)} className="text-[12.5px] font-semibold text-primary hover:underline">
                  {t.settings.edit}
                </button>
              </div>
            ))}
          </div>
        )}

        {section === "apptTypes" && (
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="mb-3.5 flex items-center justify-between">
              <div className="text-[15px] font-bold text-foreground">{t.settings.sectionAppointmentTypes}</div>
              <AddAppointmentTypeDialog trigger={<Button size="sm">{t.settings.addType.replace("+ ", "")}</Button>} />
            </div>
            {apptTypes.map((tpe) => (
              <div key={tpe.name} className="flex items-center gap-3 border-b border-border/60 py-3 last:border-b-0">
                <span className="size-2.5 rounded-[3px]" style={{ background: tpe.color }} />
                <div className="flex-1 text-[13.5px] font-semibold text-foreground/90">{tpe.name}</div>
                <div className="text-[12.5px] text-muted-foreground">{tpe.duration}</div>
              </div>
            ))}
          </div>
        )}

        {section === "hours" && (
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="mb-3.5 text-[15px] font-bold text-foreground">{t.settings.sectionHours}</div>
            {hours.map((h, i) => {
              const dayEn = businessHourSeeds[i].day;
              const open = isHourOpen(dayEn);
              return (
                <div key={h.day} className="flex items-center justify-between border-b border-border/60 py-2.5 last:border-b-0">
                  <div className="w-28 text-[13.5px] font-semibold text-foreground/90">{h.day}</div>
                  <div className="flex-1 text-[13px] text-muted-foreground">{open ? h.time : (locale === "ja" ? "休診" : "Closed")}</div>
                  <Switch checked={open} onCheckedChange={() => toggleHour(dayEn, h.day)} />
                </div>
              );
            })}
          </div>
        )}

        {section === "notifications" && (
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="mb-3.5 text-[15px] font-bold text-foreground">{t.settings.sectionNotifications}</div>
            {notifPrefs.map((n) => (
              <div key={n.key} className="flex items-center justify-between border-b border-border/60 py-3 last:border-b-0">
                <div>
                  <div className="text-[13.5px] font-semibold text-foreground/90">{n.label}</div>
                  <div className="mt-0.5 text-xs text-muted-foreground">{n.desc}</div>
                </div>
                <Switch checked={isNotifOn(n.key)} onCheckedChange={() => toggleNotif(n.key, n.label)} />
              </div>
            ))}
          </div>
        )}

        {section === "security" && (
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="mb-3.5 text-[15px] font-bold text-foreground">{t.settings.sectionSecurity}</div>
            <div className="flex items-center justify-between border-b border-border/60 py-3">
              <div>
                <div className="text-[13.5px] font-semibold text-foreground/90">{t.settings.twoFactorTitle}</div>
                <div className="mt-0.5 text-xs text-muted-foreground">{t.settings.twoFactorDescription}</div>
              </div>
              <Switch checked={store.twoFactorEnabled} onCheckedChange={toggleTwoFactor} />
            </div>
            <div className="flex items-center justify-between border-b border-border/60 py-3">
              <div>
                <div className="text-[13.5px] font-semibold text-foreground/90">{t.settings.sessionTimeoutTitle}</div>
                <div className="mt-0.5 text-xs text-muted-foreground">{t.settings.sessionTimeoutDescription}</div>
              </div>
              <div className="text-[13px] font-semibold text-foreground/80">{t.settings.sessionTimeoutValue}</div>
            </div>
            <div className="flex items-center justify-between py-3">
              <div>
                <div className="text-[13.5px] font-semibold text-foreground/90">{t.settings.passwordPolicyTitle}</div>
                <div className="mt-0.5 text-xs text-muted-foreground">{t.settings.passwordPolicyDescription}</div>
              </div>
              <button onClick={() => toast.info(t.demo.linkUnavailable)} className="text-[12.5px] font-semibold text-primary hover:underline">
                {t.settings.edit}
              </button>
            </div>
          </div>
        )}

        {section === "roles" && (
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="mb-3.5 text-[15px] font-bold text-foreground">{t.settings.sectionRoles}</div>
            {roles.map((r) => (
              <div key={r.name} className="border-b border-border/60 py-3.5 last:border-b-0">
                <div className="mb-2 text-[13.5px] font-bold text-foreground/90">{r.name}</div>
                <div className="flex flex-wrap gap-1.5">
                  {r.perms.map((p) => (
                    <span key={p} className="rounded-full bg-muted px-2.5 py-1 text-[11.5px] font-semibold text-muted-foreground">{p}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {section === "integrations" && (
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {integrationSeeds.map((seed) => {
              const record = integrationToRecord(seed, locale, isConnected(seed.id));
              const Icon = INTEGRATION_ICON[seed.id] ?? ClipboardList;
              const isHighlighted = seed.id === highlightId;
              return (
                <div
                  key={seed.id}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl border border-border bg-card p-4",
                    isHighlighted && "ring-1 ring-primary/50"
                  )}
                >
                  <div className="flex size-[34px] shrink-0 items-center justify-center rounded-[9px]" style={{ background: record.iconBg }}>
                    <Icon className="size-4" style={{ color: record.iconColor }} strokeWidth={2} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[13.5px] font-semibold text-foreground/90">{record.name}</div>
                    <div className="text-[11.5px] text-muted-foreground">{record.category}</div>
                  </div>
                  <button
                    onClick={() => setPendingIntegration({ id: seed.id, name: seed.name, connected: record.connected })}
                    className="shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[11.5px] font-bold"
                    style={{
                      background: record.connected ? "var(--mf-integration-connected-bg)" : "var(--mf-integration-disconnected-bg)",
                      color: record.connected ? "var(--mf-integration-connected-fg)" : "var(--mf-integration-disconnected-fg)",
                    }}
                  >
                    {record.connected ? t.settings.connected : t.settings.notConnected}
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {section === "billing" && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between rounded-2xl border border-border bg-card p-6">
              <div>
                <div className="mb-1.5 flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">{t.settings.currentPlan}</span>
                  <span className="rounded-md px-2 py-1 text-[10.5px] font-bold uppercase tracking-wide" style={{ background: "var(--mf-integration-connected-bg)", color: "var(--mf-integration-connected-fg)" }}>
                    {t.settings.planActive}
                  </span>
                </div>
                <div className="text-lg font-bold text-foreground">{activePlan.name} — {activePlan.price}</div>
                <div className="mt-1 text-[12.5px] text-muted-foreground">{activePlan.desc}</div>
              </div>
              <Button variant="outline" size="lg" onClick={() => setChangePlanOpen(true)}>{t.settings.changePlan}</Button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card p-5">
                <div className="mb-3.5 text-[13px] font-bold text-foreground">{t.settings.paymentMethod}</div>
                <div className="flex items-center gap-3">
                  <div className="flex h-7 w-10 items-center justify-center rounded-md bg-accent text-[10px] font-extrabold text-accent-foreground">VISA</div>
                  <div>
                    <div className="text-[13px] font-semibold text-foreground/90">•••• •••• •••• {billingSummary.paymentLast4}</div>
                    <div className="mt-0.5 text-[11.5px] text-muted-foreground">Expires {billingSummary.paymentExpires}</div>
                  </div>
                </div>
                <button onClick={() => toast.info(t.demo.linkUnavailable)} className="mt-3.5 text-[12.5px] font-semibold text-primary hover:underline">
                  {t.settings.updatePaymentMethod}
                </button>
              </div>
              <div className="rounded-2xl border border-border bg-card p-5">
                <div className="mb-3.5 text-[13px] font-bold text-foreground">{t.settings.nextInvoice}</div>
                <div className="text-[22px] font-extrabold text-foreground">$349.00</div>
                <div className="mt-1 text-xs text-muted-foreground">{t.settings.dueDate}</div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5">
              <div className="mb-3.5 text-[13px] font-bold text-foreground">{t.settings.usageSummary}</div>
              <div className="grid grid-cols-1 gap-4.5 sm:grid-cols-3">
                <UsageBar label={t.settings.usageProviders} used={billingSummary.providersUsed} total={billingSummary.providersLimit} color="oklch(0.55 0.12 250)" />
                <UsageBar label={t.settings.usageSms} used={billingSummary.smsUsed} total={billingSummary.smsLimit} color="oklch(0.6 0.12 165)" />
                <UsageBar label={t.settings.usageStorage} used={billingSummary.storageUsedGb} total={billingSummary.storageLimitGb} color="oklch(0.6 0.1 200)" unit="GB" />
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="mb-3.5 text-sm font-bold text-foreground">{t.settings.recentInvoices}</div>
              {invoices.map((inv, i) => (
                <div key={i} className="flex items-center justify-between border-b border-border/60 py-2.5 last:border-b-0">
                  <div className="flex items-center gap-2 text-[13px] text-foreground/85">
                    <FileText className="size-3.5 text-muted-foreground" /> {inv.date}
                  </div>
                  <div className="text-[13px] font-semibold text-foreground/90">{inv.amount}</div>
                  <span className="rounded-full px-2.5 py-1 text-[11.5px] font-semibold" style={{ background: "var(--mf-integration-connected-bg)", color: "var(--mf-integration-connected-fg)" }}>{t.settings.paid}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === "localization" && (
          <div className="flex flex-col gap-4">
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="mb-4.5 text-[15px] font-bold text-foreground">{t.settings.sectionLocalization}</div>
              <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                {localizationFields.map((f) => (
                  <div key={f.key}>
                    <div className="mb-1.5 text-[11.5px] text-muted-foreground">{f.label}</div>
                    <div className="flex items-center justify-between gap-2 rounded-lg border border-input px-3 py-2.5 text-[13.5px] text-foreground/90">
                      <span className="truncate">{f.value}</span>
                      <span className="shrink-0 text-[11px] text-muted-foreground">▼</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="mb-4 text-[15px] font-bold text-foreground">{locale === "ja" ? "地域の詳細設定" : "Regional Preferences"}</div>
              <div className="flex flex-col gap-3.5">
                {regionalPrefSeeds.map((rp) => (
                  <div key={rp.key} className="flex items-center gap-2.5">
                    <div className="flex size-[18px] shrink-0 items-center justify-center rounded-[5px] bg-primary">
                      <svg viewBox="0 0 10 8" className="size-2.5"><path d="M1 4l2.5 2.5L9 1" stroke="white" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </div>
                    <div className="text-[13.5px] font-medium text-foreground/85">{locale === "ja" ? rp.labelJa : rp.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <Dialog open={!!pendingIntegration} onOpenChange={(o) => !o && setPendingIntegration(null)}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>
              {pendingIntegration &&
                format(pendingIntegration.connected ? t.settings.disconnectConfirmTitle : t.settings.connectConfirmTitle, { name: pendingIntegration.name })}
            </DialogTitle>
            <DialogDescription>
              {pendingIntegration &&
                format(pendingIntegration.connected ? t.settings.disconnectConfirmDescription : t.settings.connectConfirmDescription, { name: pendingIntegration.name })}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setPendingIntegration(null)}>{t.demo.cancel}</Button>
            <Button onClick={confirmIntegrationToggle}>{t.common.confirm}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {editingProvider && (
        <EditProviderDialog provider={editingProvider} open={!!editingProvider} onOpenChange={(o) => !o && setEditingProvider(null)} />
      )}
      <ChangePlanDialog open={changePlanOpen} onOpenChange={setChangePlanOpen} />
    </div>
  );
}

function Field({ label, value, span }: { label: string; value: string; span?: boolean }) {
  return (
    <div className={span ? "col-span-2" : ""}>
      <div className="mb-1.5 text-[11.5px] text-muted-foreground">{label}</div>
      <div className="truncate rounded-lg border border-input px-3 py-2.5 text-[13.5px] text-foreground/90">{value}</div>
    </div>
  );
}

function UsageBar({ label, used, total, color, unit }: { label: string; used: number; total: number; color: string; unit?: string }) {
  const pct = Math.round((used / total) * 100);
  return (
    <div>
      <div className="mb-1.5 flex justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-semibold text-foreground/85">{used}{unit ? ` ${unit}` : ""} / {total}{unit ? ` ${unit}` : ""}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}
