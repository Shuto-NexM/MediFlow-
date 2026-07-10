"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { AlertTriangle, ListOrdered, Clock, Stethoscope, Users, Info } from "lucide-react";
import { useLocale, format } from "@/lib/i18n/locale-context";
import { getNotifications } from "@/features/mediflow/mock/notifications";
import { useMediflowStore } from "@/features/mediflow/mediflow-store";
import { SegmentedFilter } from "@/features/mediflow/components/ui/filter-bar";
import { navigateToNotification } from "@/features/mediflow/lib/notification-nav";
import { EmptyState } from "@/components/shared/empty-state";
import type { NotificationItem } from "@/features/mediflow/types";

const ICON_META: Record<NotificationItem["kind"], { icon: typeof AlertTriangle; color: string; bg: string }> = {
  alert: { icon: AlertTriangle, color: "oklch(0.6 0.14 40)", bg: "oklch(0.95 0.03 25)" },
  waitlist: { icon: ListOrdered, color: "oklch(0.55 0.12 200)", bg: "oklch(0.94 0.03 200)" },
  reminder: { icon: Clock, color: "oklch(0.55 0.13 165)", bg: "oklch(0.93 0.02 165)" },
  provider: { icon: Stethoscope, color: "oklch(0.6 0.14 40)", bg: "oklch(0.95 0.03 25)" },
  patient: { icon: Users, color: "oklch(0.55 0.13 165)", bg: "oklch(0.93 0.02 165)" },
  system: { icon: Info, color: "oklch(0.6 0.012 255)", bg: "oklch(0.95 0.006 240)" },
};

const GROUP_ORDER: NotificationItem["group"][] = ["today", "yesterday", "week", "older"];

export default function NotificationsPage() {
  const { locale, t } = useLocale();
  const router = useRouter();
  const { readNotificationIds, markNotificationRead, markAllNotificationsRead } = useMediflowStore();
  const [filter, setFilter] = useState<"all" | "unread">("all");

  function handleClick(n: NotificationItem) {
    markNotificationRead(n.id);
    navigateToNotification(n, router, locale, t);
  }

  const notifications = useMemo(() => getNotifications(locale), [locale]);
  const unreadCount = notifications.filter((n) => n.unread && !readNotificationIds[n.id]).length;

  const groupLabel: Record<NotificationItem["group"], string> = {
    today: t.notifications.groupToday,
    yesterday: t.notifications.groupYesterday,
    week: t.notifications.groupWeek,
    older: t.notifications.groupOlder,
  };

  const groups = GROUP_ORDER.map((g) => ({
    key: g,
    label: groupLabel[g],
    items: notifications.filter((n) => n.group === g && (filter === "all" || (n.unread && !readNotificationIds[n.id]))),
  })).filter((g) => g.items.length > 0);

  function markAll() {
    markAllNotificationsRead(notifications.map((n) => n.id));
    toast.success(t.notifications.allReadToast);
  }

  return (
    <div className="max-w-[760px] px-9 py-7 pb-16">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <div className="text-[22px] font-bold tracking-tight text-foreground">{t.notifications.title}</div>
          <div className="mt-1 text-[13.5px] text-muted-foreground">{format(t.notifications.unreadCount, { n: unreadCount })}</div>
        </div>
        <button onClick={markAll} className="text-[13px] font-semibold text-primary hover:underline">
          {t.notifications.markAllRead}
        </button>
      </div>

      <SegmentedFilter
        className="mb-4.5"
        value={filter}
        onChange={(k) => setFilter(k as typeof filter)}
        options={[
          { key: "all", label: t.notifications.filterAll },
          { key: "unread", label: t.notifications.filterUnread },
        ]}
      />

      {groups.length === 0 && (
        <EmptyState title={t.notifications.panelEmpty} description={t.common.noResultsDescription} className="py-14" />
      )}

      {groups.map((g) => (
        <div key={g.key} className="mb-5">
          <div className="mb-2.5 text-xs font-bold uppercase tracking-wide text-muted-foreground">{g.label}</div>
          <div className="rounded-2xl border border-border bg-card">
            {g.items.map((n) => {
              const meta = ICON_META[n.kind];
              const Icon = meta.icon;
              const isUnread = n.unread && !readNotificationIds[n.id];
              return (
                <button
                  key={n.id}
                  onClick={() => handleClick(n)}
                  className={`flex w-full items-start gap-3.5 border-b border-border/60 p-4 text-left last:border-b-0 hover:bg-muted/40 ${isUnread ? "bg-accent/25" : ""}`}
                >
                  <div className="flex size-[34px] shrink-0 items-center justify-center rounded-[9px]" style={{ background: meta.bg }}>
                    <Icon className="size-4" style={{ color: meta.color }} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <div className="text-[13.5px] font-bold text-foreground">{n.title}</div>
                      {isUnread && <span className="size-1.5 shrink-0 rounded-full bg-primary" />}
                    </div>
                    <div className="mt-0.5 text-[13px] leading-relaxed text-muted-foreground">{n.text}</div>
                    <div className="mt-1.5 text-[11.5px] text-muted-foreground/70">{n.time}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
