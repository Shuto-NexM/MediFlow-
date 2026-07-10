import type { Provider } from "@/features/mediflow/types";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export function providerStatusLabel(status: Provider["status"], t: Dictionary): string {
  const map: Record<Provider["status"], string> = {
    available: t.providers.statusAvailable,
    fully_booked: t.providers.statusFullyBooked,
    in_session: t.providers.statusInSession,
    off_today: t.providers.statusOffToday,
  };
  return map[status];
}
