import { toast } from "sonner";
import { localizedHref } from "@/lib/i18n/locale-context";
import type { Dictionary, Locale } from "@/lib/i18n/dictionaries";
import type { NotificationItem, NotificationTargetPage } from "@/features/mediflow/types";

type Router = { push: (href: string) => void };

const FALLBACK_TOAST_KEY: Partial<Record<NotificationTargetPage, keyof Dictionary["notifications"]>> = {
  calendar: "openedAppointmentToast",
  waitlist: "openedWaitlistToast",
  providers: "openedProviderToast",
  reports: "openedReportToast",
};

export function navigateToNotification(
  n: NotificationItem,
  router: Router,
  locale: Locale,
  t: Dictionary
) {
  const target = n.target;
  if (!target) {
    router.push(localizedHref(locale, "/notifications"));
    return;
  }

  if (target.page === "patients" && target.id) {
    router.push(localizedHref(locale, `/patients/${target.id}`));
    return;
  }

  const qs = new URLSearchParams({
    ...(target.params ?? {}),
    ...(target.id ? { highlight: target.id } : {}),
  }).toString();
  router.push(localizedHref(locale, `/${target.page}${qs ? `?${qs}` : ""}`));

  // Exact focus (an id, or meaningful filter params) needs no fallback toast —
  // the highlight/filter itself communicates where the user landed.
  if (!target.id && !target.params) {
    const key = FALLBACK_TOAST_KEY[target.page];
    if (key) toast.info(t.notifications[key]);
  }
}
