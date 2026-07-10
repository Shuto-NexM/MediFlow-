import type { Locale } from "@/lib/i18n/dictionaries";
import type { NotificationItem, NotificationTarget } from "@/features/mediflow/types";

interface NotifSeed {
  id: string;
  group: NotificationItem["group"];
  kind: NotificationItem["kind"];
  title: string;
  titleJa: string;
  text: string;
  textJa: string;
  time: string;
  timeJa: string;
  unread: boolean;
  target?: NotificationTarget;
}

const seeds: NotifSeed[] = [
  { id: "n1", group: "today", kind: "alert", title: "Schedule Conflict", titleJa: "スケジュール競合", text: "Dr. Okafor is double-booked at 3:00 PM in Room 5.", textJa: "Dr. Okaforが15:00に診察室5でダブルブッキングされています。", time: "10 minutes ago", timeJa: "10分前", unread: true, target: { page: "calendar", params: { view: "provider", provider: "prov-okafor" } } },
  { id: "n2", group: "today", kind: "waitlist", title: "Waitlist Opportunity", titleJa: "キャンセル待ちの機会", text: "2:30 PM opening with Dr. Patel matches 2 waitlisted patients.", textJa: "Dr. Patelの14:30の空きがキャンセル待ちの患者2名と一致しました。", time: "32 minutes ago", timeJa: "32分前", unread: true, target: { page: "waitlist", id: "wl-1" } },
  { id: "n3", group: "today", kind: "reminder", title: "Appointment Reminder Sent", titleJa: "予約リマインダー送信済み", text: "18 reminder messages sent for tomorrow's appointments.", textJa: "明日の予約に対して18件のリマインダーを送信しました。", time: "1 hour ago", timeJa: "1時間前", unread: true, target: { page: "appointments", params: { date: "tomorrow" } } },
  { id: "n4", group: "today", kind: "provider", title: "Provider Unavailable", titleJa: "医療スタッフの休暇", text: "Dr. Vasquez marked tomorrow as unavailable — 4 appointments need reassignment.", textJa: "Dr. Vasquezが明日を休暇として設定 — 予約4件の振り替えが必要です。", time: "2 hours ago", timeJa: "2時間前", unread: true, target: { page: "providers", id: "prov-vasquez" } },
  { id: "n5", group: "today", kind: "patient", title: "Patient Checked In", titleJa: "患者受付完了", text: "Amelia Ross checked in for her 9:00 AM appointment.", textJa: "Amelia Rossさんが9:00の予約で受付しました。", time: "4 hours ago", timeJa: "4時間前", unread: false, target: { page: "patients", id: "pat-ross" } },
  { id: "n6", group: "yesterday", kind: "patient", title: "Patient Update", titleJa: "患者情報の更新", text: "Amelia Ross updated her contact information.", textJa: "Amelia Rossさんが連絡先情報を更新しました。", time: "Yesterday, 4:12 PM", timeJa: "昨日 16:12", unread: false, target: { page: "patients", id: "pat-ross" } },
  { id: "n7", group: "yesterday", kind: "system", title: "Schedule Conflict Resolved", titleJa: "スケジュール競合が解決", text: "Room assignment conflict for Jul 8 was resolved automatically.", textJa: "7月8日の診察室割り当ての競合が自動的に解決されました。", time: "Yesterday, 11:20 AM", timeJa: "昨日 11:20", unread: false, target: { page: "calendar" } },
  { id: "n8", group: "week", kind: "waitlist", title: "Waitlist Opportunity", titleJa: "キャンセル待ちの機会", text: "A morning slot opened with Dr. Chen — no waitlist matches found.", textJa: "Dr. Chenの午前枠が空きましたが、一致するキャンセル待ちはありませんでした。", time: "3 days ago", timeJa: "3日前", unread: false, target: { page: "waitlist" } },
  { id: "n9", group: "week", kind: "provider", title: "Provider Unavailable", titleJa: "医療スタッフの休暇", text: "Dr. Torres requested time off for Jul 6 — approved by admin.", textJa: "Dr. Torresが7月6日の休暇を申請 — 管理者が承認しました。", time: "4 days ago", timeJa: "4日前", unread: false, target: { page: "providers", id: "prov-torres" } },
  { id: "n10", group: "older", kind: "system", title: "Integration Connected", titleJa: "連携サービスが接続されました", text: "Google Calendar sync was reconnected by a clinic administrator.", textJa: "クリニック管理者によりGoogleカレンダー連携が再接続されました。", time: "Jun 28, 2026", timeJa: "2026年6月28日", unread: false, target: { page: "settings", id: "google-calendar", params: { section: "integrations" } } },
  { id: "n11", group: "older", kind: "reminder", title: "Monthly Report Ready", titleJa: "月次レポートが準備完了", text: "June operational report is available in Reports.", textJa: "6月の運用レポートがレポートページで確認できます。", time: "Jun 30, 2026", timeJa: "2026年6月30日", unread: false, target: { page: "reports" } },
];

export function getNotifications(locale: Locale): NotificationItem[] {
  const ja = locale === "ja";
  return seeds.map((s) => ({
    id: s.id,
    group: s.group,
    kind: s.kind,
    title: ja ? s.titleJa : s.title,
    text: ja ? s.textJa : s.text,
    time: ja ? s.timeJa : s.time,
    unread: s.unread,
    target: s.target,
  }));
}
