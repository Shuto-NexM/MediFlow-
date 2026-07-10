import type { AppointmentStatus, Priority } from "@/features/mediflow/types";
import { statusStyle, priorityStyle } from "@/features/mediflow/mock/colors";
import { useLocale } from "@/lib/i18n/locale-context";

export function StatusBadge({ status }: { status: AppointmentStatus }) {
  const { t } = useLocale();
  const style = statusStyle(status);
  return (
    <span
      className="inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[11.5px] font-semibold"
      style={{ background: style.bg, color: style.fg }}
    >
      {t.status[status]}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  const { t } = useLocale();
  const style = priorityStyle(priority);
  return (
    <span
      className="inline-flex whitespace-nowrap rounded-md px-2 py-1 text-[10.5px] font-bold uppercase tracking-wide"
      style={{ background: style.bg, color: style.fg }}
    >
      {t.priority[priority]}
    </span>
  );
}
