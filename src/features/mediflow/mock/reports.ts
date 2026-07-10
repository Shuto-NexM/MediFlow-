import type { Locale } from "@/lib/i18n/dictionaries";

export interface TrendBar {
  label: string;
  height: number;
  highlighted?: boolean;
}

const MONTH_JA: Record<string, string> = {
  Jan: "1月", Feb: "2月", Mar: "3月", Apr: "4月", May: "5月", Jun: "6月",
  Jul: "7月", Aug: "8月", Sep: "9月", Oct: "10月", Nov: "11月", Dec: "12月",
};
const DAY_JA: Record<string, string> = {
  Mon: "月", Tue: "火", Wed: "水", Thu: "木", Fri: "金", Sat: "土", Sun: "日",
};

function localizeLabel(label: string, locale: Locale, map: Record<string, string>): string {
  return locale === "ja" ? map[label] ?? label : label;
}

export interface UtilizationRow {
  name: string;
  pct: number;
}

export interface CancellationRow {
  label: string;
  cancelHeight: number;
  noShowHeight: number;
}

export function getReportKpis() {
  return [
    { key: "kpiTotalAppointments", value: "842", trend: "+6.2%", positive: true },
    { key: "kpiNoShowRate", value: "8.1%", trend: "-1.3pt", positive: true },
    { key: "kpiReturnRate", value: "74%", trend: "+2.4pt", positive: true },
    { key: "kpiCapacity", value: "71%", trend: "-3.1pt", positive: false },
  ];
}

export function getBookingTrend(locale: Locale = "en"): TrendBar[] {
  return [
    { label: "Jan", height: 60 },
    { label: "Feb", height: 74 },
    { label: "Mar", height: 66 },
    { label: "Apr", height: 88 },
    { label: "May", height: 96 },
    { label: "Jun", height: 110 },
    { label: "Jul", height: 130, highlighted: true },
    { label: "Aug", height: 70 },
  ].map((b) => ({ ...b, label: localizeLabel(b.label, locale, MONTH_JA) }));
}

export function getReportUtilization(): UtilizationRow[] {
  return [
    { name: "Dr. Sarah Chen", pct: 96 },
    { name: "Dr. Amit Patel", pct: 71 },
    { name: "Dr. Ngozi Okafor", pct: 88 },
    { name: "Dr. Michael Torres", pct: 54 },
    { name: "Dr. Hana Suzuki", pct: 82 },
  ];
}

export function getCancellationTrend(locale: Locale = "en"): CancellationRow[] {
  return [
    { label: "Feb", cancelHeight: 30, noShowHeight: 20 },
    { label: "Mar", cancelHeight: 38, noShowHeight: 24 },
    { label: "Apr", cancelHeight: 26, noShowHeight: 18 },
    { label: "May", cancelHeight: 34, noShowHeight: 22 },
    { label: "Jun", cancelHeight: 22, noShowHeight: 14 },
    { label: "Jul", cancelHeight: 18, noShowHeight: 10 },
  ].map((c) => ({ ...c, label: localizeLabel(c.label, locale, MONTH_JA) }));
}

export function getOperationalKpis() {
  return [
    { key: "opWaitTime", value: "11 min" },
    { key: "opVisitDuration", value: "24 min" },
    { key: "opNewPatients", value: "58" },
    { key: "opWaitlistBookings", value: "31" },
    { key: "opConflictsResolved", value: "14" },
  ];
}

export function getDashboardTrend(locale: Locale = "en"): TrendBar[] {
  return [
    { label: "Wed", height: 62 },
    { label: "Thu", height: 78 },
    { label: "Fri", height: 54 },
    { label: "Sat", height: 30 },
    { label: "Mon", height: 88 },
    { label: "Tue", height: 106, highlighted: true },
    { label: "Wed", height: 40 },
  ].map((d) => ({ ...d, label: localizeLabel(d.label, locale, DAY_JA) }));
}

export const NO_SHOW_RATE_DEG = 29;
export const NO_SHOW_RATE_PCT = "8.1%";
export const NO_SHOW_RATE_PREV = "9.4%";
