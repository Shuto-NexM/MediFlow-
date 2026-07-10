import type { Locale } from "@/lib/i18n/dictionaries";

export const clinicInfo = {
  name: "Riverstone Medical Center",
  phone: "(555) 300-1200",
  address: "1450 Harborview Drive, Suite 200, Portland, OR 97201",
  email: "frontdesk@riverstonemed.com",
  timezone: "Pacific Time (US & Canada)",
};

export interface AppointmentTypeRow {
  name: string;
  nameJa: string;
  duration: string;
  durationJa: string;
  color: string;
}

const appointmentTypeSeeds: AppointmentTypeRow[] = [
  { name: "New Patient Consult", nameJa: "初診相談", duration: "45 min", durationJa: "45分", color: "oklch(0.6 0.13 250)" },
  { name: "Follow-up", nameJa: "フォローアップ", duration: "20 min", durationJa: "20分", color: "oklch(0.65 0.12 165)" },
  { name: "Annual Exam", nameJa: "年次健診", duration: "30 min", durationJa: "30分", color: "oklch(0.65 0.1 200)" },
  { name: "Procedure", nameJa: "処置", duration: "60 min", durationJa: "60分", color: "oklch(0.6 0.12 40)" },
  { name: "Telehealth Visit", nameJa: "オンライン診療", duration: "15 min", durationJa: "15分", color: "oklch(0.65 0.1 300)" },
];

export function getAppointmentTypes(locale: Locale) {
  const ja = locale === "ja";
  return appointmentTypeSeeds.map((t) => ({
    name: ja ? t.nameJa : t.name,
    duration: ja ? t.durationJa : t.duration,
    color: t.color,
  }));
}

export interface BusinessHourRow {
  day: string;
  dayJa: string;
  time: string;
  timeJa: string;
  open: boolean;
}

export const businessHourSeeds: BusinessHourRow[] = [
  { day: "Monday", dayJa: "月曜日", time: "8:00 AM – 6:00 PM", timeJa: "8:00 – 18:00", open: true },
  { day: "Tuesday", dayJa: "火曜日", time: "8:00 AM – 6:00 PM", timeJa: "8:00 – 18:00", open: true },
  { day: "Wednesday", dayJa: "水曜日", time: "8:00 AM – 6:00 PM", timeJa: "8:00 – 18:00", open: true },
  { day: "Thursday", dayJa: "木曜日", time: "8:00 AM – 6:00 PM", timeJa: "8:00 – 18:00", open: true },
  { day: "Friday", dayJa: "金曜日", time: "8:00 AM – 5:00 PM", timeJa: "8:00 – 17:00", open: true },
  { day: "Saturday", dayJa: "土曜日", time: "9:00 AM – 1:00 PM", timeJa: "9:00 – 13:00", open: true },
  { day: "Sunday", dayJa: "日曜日", time: "Closed", timeJa: "休診", open: false },
];

export function getBusinessHours(locale: Locale) {
  const ja = locale === "ja";
  return businessHourSeeds.map((h) => ({
    day: ja ? h.dayJa : h.day,
    time: ja ? h.timeJa : h.time,
    open: h.open,
  }));
}

export interface NotifPrefSeed {
  key: string;
  label: string;
  labelJa: string;
  desc: string;
  descJa: string;
  on: boolean;
}

export const notifPrefSeeds: NotifPrefSeed[] = [
  { key: "reminders", label: "Appointment Reminders", labelJa: "予約リマインダー", desc: "Send SMS/email reminders 24 hours ahead", descJa: "24時間前にSMS・メールでリマインダーを送信", on: true },
  { key: "conflicts", label: "Schedule Conflict Alerts", labelJa: "スケジュール競合アラート", desc: "Notify staff of double-bookings instantly", descJa: "ダブルブッキングをスタッフに即時通知", on: true },
  { key: "waitlistOpp", label: "Waitlist Opportunities", labelJa: "キャンセル待ちの機会", desc: "Alert front desk when a slot opens", descJa: "空き枠が発生した際に受付に通知", on: true },
  { key: "providerUnavail", label: "Provider Unavailability", labelJa: "医療スタッフの不在", desc: "Notify when a provider marks time off", descJa: "医療スタッフが休暇を設定した際に通知", on: true },
  { key: "marketing", label: "Marketing Updates", labelJa: "マーケティング情報", desc: "Product news and feature announcements", descJa: "製品ニュースや新機能のお知らせ", on: false },
];

export function getNotifPrefs(locale: Locale) {
  const ja = locale === "ja";
  return notifPrefSeeds.map((n) => ({
    key: n.key,
    label: ja ? n.labelJa : n.label,
    desc: ja ? n.descJa : n.desc,
    on: n.on,
  }));
}

export interface RoleRow {
  name: string;
  nameJa: string;
  perms: string[];
  permsJa: string[];
}

const roleSeeds: RoleRow[] = [
  { name: "Clinic Administrator", nameJa: "クリニック管理者", perms: ["Full Access", "Billing", "Roles & Permissions", "Integrations"], permsJa: ["フルアクセス", "請求", "権限・ロール", "連携サービス"] },
  { name: "Practice Manager", nameJa: "業務マネージャー", perms: ["Schedules", "Reports", "Provider Management"], permsJa: ["スケジュール", "レポート", "医療スタッフ管理"] },
  { name: "Receptionist", nameJa: "受付", perms: ["Appointments", "Patients", "Waitlist"], permsJa: ["予約", "患者", "キャンセル待ち"] },
  { name: "Provider", nameJa: "医療スタッフ", perms: ["Own Schedule", "Patient Charts"], permsJa: ["自身のスケジュール", "患者カルテ"] },
];

export function getRoles(locale: Locale) {
  const ja = locale === "ja";
  return roleSeeds.map((r) => ({
    name: ja ? r.nameJa : r.name,
    perms: ja ? r.permsJa : r.perms,
  }));
}

export interface LocalizationField {
  key: string;
  label: string;
  labelJa: string;
  valueEn: string;
  valueJa: string;
}

export const localizationFieldSeeds: LocalizationField[] = [
  { key: "language", label: "Language", labelJa: "言語", valueEn: "English (United States)", valueJa: "日本語" },
  { key: "dateFormat", label: "Date Format", labelJa: "日付形式", valueEn: "MM/DD/YYYY", valueJa: "YYYY/MM/DD" },
  { key: "timeFormat", label: "Time Format", labelJa: "時刻形式", valueEn: "12-hour", valueJa: "24時間表記" },
  { key: "currency", label: "Currency", labelJa: "通貨", valueEn: "USD ($)", valueJa: "JPY (¥)" },
  { key: "timezone", label: "Timezone", labelJa: "タイムゾーン", valueEn: "Pacific Time (US & Canada)", valueJa: "太平洋標準時（米国・カナダ）" },
  { key: "firstDay", label: "First Day of Week", labelJa: "週の開始日", valueEn: "Sunday", valueJa: "月曜日" },
  { key: "measurement", label: "Measurement System", labelJa: "単位系", valueEn: "Imperial", valueJa: "メートル法" },
  { key: "country", label: "Default Country", labelJa: "デフォルトの国", valueEn: "United States", valueJa: "日本" },
];

export function getLocalizationFields(locale: Locale) {
  const ja = locale === "ja";
  return localizationFieldSeeds.map((f) => ({
    key: f.key,
    label: ja ? f.labelJa : f.label,
    value: ja ? f.valueJa : f.valueEn,
  }));
}

export interface RegionalPrefSeed {
  key: string;
  label: string;
  labelJa: string;
  on: boolean;
}

export const regionalPrefSeeds: RegionalPrefSeed[] = [
  { key: "holidays", label: "Display holidays", labelJa: "祝日を表示する", on: true },
  { key: "autoDetect", label: "Automatically detect browser language", labelJa: "ブラウザの言語を自動検出する", on: true },
  { key: "localeReports", label: "Use clinic locale for exported reports", labelJa: "書き出しレポートにクリニックの地域設定を使用する", on: true },
];
