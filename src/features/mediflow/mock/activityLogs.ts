import type { Locale } from "@/lib/i18n/dictionaries";

interface ActivitySeed {
  time: string;
  text: string;
  textJa: string;
}

const seeds: ActivitySeed[] = [
  { time: "8:52 AM", text: "Amelia Ross checked in for 9:00 AM appointment", textJa: "Amelia Rossさんが9:00の予約で受付しました" },
  { time: "8:40 AM", text: "Dr. Chen updated availability for Thursday", textJa: "Dr. Chenが木曜日の空き状況を更新しました" },
  { time: "8:31 AM", text: "New patient Grace Lin booked online", textJa: "新患のGrace Linさんがオンラインで予約しました" },
  { time: "8:15 AM", text: "Appointment cancelled — Marcus Diaz, 4:00 PM", textJa: "予約がキャンセルされました — Marcus Diazさん、16:00" },
  { time: "7:58 AM", text: "Waitlist match sent to Jonathan Reeves", textJa: "Jonathan Reevesさんにキャンセル待ちの一致を通知しました" },
];

export function getRecentActivity(locale: Locale) {
  const ja = locale === "ja";
  return seeds.map((s) => ({ time: s.time, text: ja ? s.textJa : s.text }));
}

export function getUpcomingProcedures(locale: Locale) {
  if (locale === "ja") {
    return [
      { name: "皮膚生検（小）", provider: "Dr. Vasquez", room: "R2", time: "13:00" },
      { name: "心臓負荷試験", provider: "Dr. Patel", room: "R3", time: "15:15" },
      { name: "関節注射", provider: "Dr. Torres", room: "R4", time: "16:30" },
    ];
  }
  return [
    { name: "Minor Skin Biopsy", provider: "Dr. Vasquez", room: "R2", time: "1:00 PM" },
    { name: "Cardiac Stress Test", provider: "Dr. Patel", room: "R3", time: "3:15 PM" },
    { name: "Joint Injection", provider: "Dr. Torres", room: "R4", time: "4:30 PM" },
  ];
}

export function getDashboardAlerts(locale: Locale) {
  if (locale === "ja") {
    return [
      { text: "スケジュール競合：Dr. Okaforが15:00に診察室5でダブルブッキングされています。", colorKey: "danger" as const },
      { text: "Dr. Vasquezが明日休暇です — 予約4件の振り替えが必要です。", colorKey: "warning" as const },
      { text: "キャンセル待ちの機会：14:30の空きがDr. Patelで患者2名と一致しました。", colorKey: "info" as const },
    ];
  }
  return [
    { text: "Schedule conflict: Dr. Okafor double-booked at 3:00 PM in Room 5.", colorKey: "danger" as const },
    { text: "Dr. Vasquez unavailable tomorrow — 4 appointments need reassignment.", colorKey: "warning" as const },
    { text: "Waitlist opportunity: 2:30 PM opened with Dr. Patel matches 2 patients.", colorKey: "info" as const },
  ];
}
