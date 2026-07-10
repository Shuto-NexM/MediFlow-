import type { Locale } from "@/lib/i18n/dictionaries";
import type { WaitlistEntry } from "@/features/mediflow/types";

interface WaitlistSeed {
  id: string;
  name: string;
  service: string;
  serviceJa: string;
  priority: WaitlistEntry["priority"];
  provider: string;
  dates: string;
  datesJa: string;
  aiNote: string;
  aiNoteJa: string;
}

const seeds: WaitlistSeed[] = [
  { id: "wl-1", name: "Jonathan Reeves", service: "Cardiology consult", serviceJa: "循環器科相談", priority: "high", provider: "Dr. Amit Patel", dates: "This week, mornings", datesJa: "今週・午前中", aiNote: "Strong match — Dr. Patel opens Wed 2:30 PM, aligns with stated availability.", aiNoteJa: "好適な一致 — Dr. Patelが水曜14:30に空きあり、希望日時と一致します。" },
  { id: "wl-2", name: "Sofia Marín", service: "Dermatology follow-up", serviceJa: "皮膚科フォローアップ", priority: "high", provider: "Dr. Elena Vasquez", dates: "Next 3 days", datesJa: "今後3日以内", aiNote: "No matching opening yet — recommend Thursday standby list.", aiNoteJa: "現時点で一致する空きなし — 木曜のスタンバイリストを推奨。" },
  { id: "wl-3", name: "Mei Tanaka", service: "Follow-up visit", serviceJa: "フォローアップ診察", priority: "medium", provider: "Dr. Sarah Chen", dates: "Flexible this month", datesJa: "今月中、日程は柔軟", aiNote: "Dr. Chen fully booked through Friday — hold for next week.", aiNoteJa: "Dr. Chenは金曜まで予約満了 — 来週に持ち越し。" },
  { id: "wl-4", name: "Derek Holt", service: "Orthopedic consult", serviceJa: "整形外科相談", priority: "medium", provider: "Dr. Michael Torres", dates: "Weekday afternoons", datesJa: "平日午後", aiNote: "Match found — Dr. Torres has 2 open slots Thursday afternoon.", aiNoteJa: "一致あり — Dr. Torresは木曜午後に2枠空きがあります。" },
  { id: "wl-5", name: "Ingrid Solberg", service: "Annual exam", serviceJa: "年次健診", priority: "medium", provider: "Any available", dates: "Next 2 weeks", datesJa: "今後2週間以内", aiNote: "Low urgency — auto-notify when any provider opens a routine slot.", aiNoteJa: "緊急度は低 — いずれかの医師に定期枠が空き次第、自動通知します。" },
  { id: "wl-6", name: "Carlos Mendes", service: "Annual exam", serviceJa: "年次健診", priority: "low", provider: "Any available", dates: "No preference", datesJa: "希望日時なし", aiNote: "Standby — will fill last-minute cancellations automatically.", aiNoteJa: "スタンバイ — 直前キャンセルが出た際に自動的に案内します。" },
  { id: "wl-7", name: "Priya Nair", service: "Pediatric check-up", serviceJa: "小児健診", priority: "low", provider: "Dr. Ngozi Okafor", dates: "School holidays", datesJa: "学校休暇期間", aiNote: "Dr. Okafor schedule stable — expect opening in 2 weeks.", aiNoteJa: "Dr. Okaforのスケジュールは安定 — 2週間以内に空きが見込まれます。" },
];

export function getWaitlist(locale: Locale): WaitlistEntry[] {
  const ja = locale === "ja";
  return seeds.map((s) => ({
    id: s.id,
    patientName: s.name,
    service: ja ? s.serviceJa : s.service,
    priority: s.priority,
    providerName: s.provider,
    dates: ja ? s.datesJa : s.dates,
    aiNote: ja ? s.aiNoteJa : s.aiNote,
  }));
}
