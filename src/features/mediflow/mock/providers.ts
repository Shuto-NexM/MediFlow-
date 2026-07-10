import type { Locale } from "@/lib/i18n/dictionaries";
import { dictionaries } from "@/lib/i18n/dictionaries";
import type { Provider } from "@/features/mediflow/types";
import { avatarPalette } from "./colors";

interface ProviderSeed {
  id: string;
  name: string;
  specialty: string;
  status: Provider["status"];
  workloadUsed: number;
  workloadTotal: number;
  todayCount: number;
  leaveDaysAgo: number | null;
  leaveLabel: string;
}

function initialsOf(name: string): string {
  const parts = name.replace(/^Dr\.\s*/, "").split(" ");
  return parts
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const providerSeeds: ProviderSeed[] = [
  { id: "prov-chen", name: "Dr. Sarah Chen", specialty: "Internal Medicine", status: "fully_booked", workloadUsed: 8, workloadTotal: 8, todayCount: 8, leaveDaysAgo: null, leaveLabel: "None scheduled" },
  { id: "prov-patel", name: "Dr. Amit Patel", specialty: "Cardiology", status: "available", workloadUsed: 4, workloadTotal: 8, todayCount: 4, leaveDaysAgo: null, leaveLabel: "Aug 4–6" },
  { id: "prov-okafor", name: "Dr. Ngozi Okafor", specialty: "Pediatrics", status: "in_session", workloadUsed: 6, workloadTotal: 7, todayCount: 6, leaveDaysAgo: null, leaveLabel: "None scheduled" },
  { id: "prov-vasquez", name: "Dr. Elena Vasquez", specialty: "Dermatology", status: "off_today", workloadUsed: 0, workloadTotal: 0, todayCount: 0, leaveDaysAgo: null, leaveLabel: "Today" },
  { id: "prov-torres", name: "Dr. Michael Torres", specialty: "Orthopedics", status: "available", workloadUsed: 3, workloadTotal: 8, todayCount: 3, leaveDaysAgo: null, leaveLabel: "None scheduled" },
  { id: "prov-suzuki", name: "Dr. Hana Suzuki", specialty: "Dentistry", status: "in_session", workloadUsed: 7, workloadTotal: 8, todayCount: 7, leaveDaysAgo: null, leaveLabel: "Sep 1–5" },
  { id: "prov-nakamura", name: "Dr. Kenji Nakamura", specialty: "Family Medicine", status: "available", workloadUsed: 2, workloadTotal: 8, todayCount: 2, leaveDaysAgo: null, leaveLabel: "None scheduled" },
  { id: "prov-alvarez", name: "Dr. Priya Alvarez", specialty: "Endocrinology", status: "available", workloadUsed: 5, workloadTotal: 8, todayCount: 5, leaveDaysAgo: null, leaveLabel: "Oct 12–13" },
  { id: "prov-osei", name: "Dr. Kwame Osei", specialty: "Cardiology", status: "in_session", workloadUsed: 6, workloadTotal: 8, todayCount: 6, leaveDaysAgo: null, leaveLabel: "None scheduled" },
];

function toProvider(seed: ProviderSeed, locale: Locale): Provider {
  const t = dictionaries[locale];
  const specialty = t.specialties[seed.specialty] ?? seed.specialty;
  const pct = seed.workloadTotal === 0 ? 0 : Math.round((seed.workloadUsed / seed.workloadTotal) * 100);
  return {
    id: seed.id,
    name: seed.name,
    initials: initialsOf(seed.name),
    specialty,
    status: seed.status,
    workloadPct: pct,
    workloadLabel: `${seed.workloadUsed} / ${seed.workloadTotal}`,
    todayCount: seed.todayCount,
    leave: seed.leaveLabel === "None scheduled" ? t.providers.leaveNone : seed.leaveLabel,
  };
}

export function getProviders(locale: Locale): Provider[] {
  return providerSeeds.map((s) => toProvider(s, locale));
}

export function getProviderById(locale: Locale, id: string): Provider | undefined {
  return getProviders(locale).find((p) => p.id === id);
}

export function getProviderAvatarStyle(id: string) {
  return avatarPalette(id);
}

export function getProviderStats(locale: Locale) {
  const providers = getProviders(locale);
  return {
    total: providers.length,
    available: providers.filter((p) => p.status === "available").length,
    inSession: providers.filter((p) => p.status === "in_session").length,
    onLeave: providers.filter((p) => p.status === "off_today").length,
  };
}
