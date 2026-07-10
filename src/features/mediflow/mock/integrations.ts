import type { Locale } from "@/lib/i18n/dictionaries";
import type { IntegrationRecord } from "@/features/mediflow/types";

interface IntegrationSeed {
  id: string;
  name: string;
  category: string;
  categoryJa: string;
  connected: boolean;
  iconBg: string;
  iconColor: string;
}

export const integrationSeeds: IntegrationSeed[] = [
  { id: "google-calendar", name: "Google Calendar", category: "Scheduling", categoryJa: "スケジューリング", connected: true, iconBg: "oklch(0.92 0.05 250)", iconColor: "oklch(0.5 0.14 250)" },
  { id: "outlook-calendar", name: "Outlook Calendar", category: "Scheduling", categoryJa: "スケジューリング", connected: false, iconBg: "oklch(0.92 0.03 200)", iconColor: "oklch(0.48 0.1 200)" },
  { id: "zoom", name: "Zoom", category: "Telehealth", categoryJa: "オンライン診療", connected: true, iconBg: "oklch(0.92 0.03 250)", iconColor: "oklch(0.5 0.13 250)" },
  { id: "teams", name: "Microsoft Teams", category: "Telehealth", categoryJa: "オンライン診療", connected: false, iconBg: "oklch(0.92 0.03 260)", iconColor: "oklch(0.5 0.12 260)" },
  { id: "stripe", name: "Stripe", category: "Payments", categoryJa: "決済", connected: true, iconBg: "oklch(0.92 0.04 290)", iconColor: "oklch(0.5 0.13 290)" },
  { id: "twilio", name: "Twilio", category: "SMS", categoryJa: "SMS", connected: true, iconBg: "oklch(0.92 0.03 0)", iconColor: "oklch(0.5 0.14 15)" },
  { id: "email-provider", name: "Email Provider", category: "Notifications", categoryJa: "通知", connected: true, iconBg: "oklch(0.92 0.03 200)", iconColor: "oklch(0.48 0.1 200)" },
  { id: "sms-gateway", name: "SMS Gateway", category: "Notifications", categoryJa: "通知", connected: true, iconBg: "oklch(0.92 0.03 165)", iconColor: "oklch(0.48 0.12 165)" },
  { id: "ehr-system", name: "EHR System", category: "Records", categoryJa: "電子カルテ", connected: false, iconBg: "oklch(0.92 0.03 140)", iconColor: "oklch(0.48 0.1 140)" },
  { id: "payment-processing", name: "Payment Processing", category: "Payments", categoryJa: "決済", connected: true, iconBg: "oklch(0.92 0.03 90)", iconColor: "oklch(0.5 0.1 90)" },
];

export function integrationToRecord(seed: IntegrationSeed, locale: Locale, overrideConnected?: boolean): IntegrationRecord & { iconBg: string; iconColor: string; category: string } {
  return {
    id: seed.id,
    name: seed.name,
    category: locale === "ja" ? seed.categoryJa : seed.category,
    connected: overrideConnected ?? seed.connected,
    iconBg: seed.iconBg,
    iconColor: seed.iconColor,
  };
}
