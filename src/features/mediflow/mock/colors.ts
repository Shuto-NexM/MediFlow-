import type { AppointmentStatus, Priority } from "@/features/mediflow/types";

export interface TwoTone {
  bg: string;
  fg: string;
}

const STATUS_STYLE: Record<AppointmentStatus, TwoTone> = {
  completed: { bg: "var(--mf-status-completed-bg)", fg: "var(--mf-status-completed-fg)" },
  checked_in: { bg: "var(--mf-status-checked_in-bg)", fg: "var(--mf-status-checked_in-fg)" },
  in_progress: { bg: "var(--mf-status-in_progress-bg)", fg: "var(--mf-status-in_progress-fg)" },
  waiting: { bg: "var(--mf-status-waiting-bg)", fg: "var(--mf-status-waiting-fg)" },
  confirmed: { bg: "var(--mf-status-confirmed-bg)", fg: "var(--mf-status-confirmed-fg)" },
  cancelled: { bg: "var(--mf-status-cancelled-bg)", fg: "var(--mf-status-cancelled-fg)" },
  no_show: { bg: "var(--mf-status-cancelled-bg)", fg: "var(--mf-status-cancelled-fg)" },
};

export function statusStyle(status: AppointmentStatus): TwoTone {
  return STATUS_STYLE[status];
}

const PRIORITY_STYLE: Record<Priority, TwoTone> = {
  high: { bg: "var(--mf-priority-high-bg)", fg: "var(--mf-priority-high-fg)" },
  medium: { bg: "var(--mf-priority-medium-bg)", fg: "var(--mf-priority-medium-fg)" },
  low: { bg: "var(--mf-priority-low-bg)", fg: "var(--mf-priority-low-fg)" },
};

export function priorityStyle(priority: Priority): TwoTone {
  return PRIORITY_STYLE[priority];
}

const AVATAR_PALETTE: TwoTone[] = [
  { bg: "var(--mf-avatar-0-bg)", fg: "var(--mf-avatar-0-fg)" },
  { bg: "var(--mf-avatar-1-bg)", fg: "var(--mf-avatar-1-fg)" },
  { bg: "var(--mf-avatar-2-bg)", fg: "var(--mf-avatar-2-fg)" },
  { bg: "var(--mf-avatar-3-bg)", fg: "var(--mf-avatar-3-fg)" },
  { bg: "var(--mf-avatar-4-bg)", fg: "var(--mf-avatar-4-fg)" },
  { bg: "var(--mf-avatar-5-bg)", fg: "var(--mf-avatar-5-fg)" },
  { bg: "var(--mf-avatar-6-bg)", fg: "var(--mf-avatar-6-fg)" },
];

function hashSeed(seed: string): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return h;
}

export function avatarPalette(seed: string): TwoTone {
  return AVATAR_PALETTE[hashSeed(seed) % AVATAR_PALETTE.length];
}

export interface VisitTypeStyle {
  bg: string;
  border: string;
  text: string;
  sub: string;
  tag: string;
}

const VISIT_PALETTE: Record<"blue" | "teal" | "amber" | "slate", VisitTypeStyle> = {
  blue: {
    bg: "var(--mf-visit-blue-bg)",
    border: "var(--mf-visit-blue-border)",
    text: "var(--mf-visit-blue-text)",
    sub: "var(--mf-visit-blue-sub)",
    tag: "var(--mf-visit-blue-tag)",
  },
  teal: {
    bg: "var(--mf-visit-teal-bg)",
    border: "var(--mf-visit-teal-border)",
    text: "var(--mf-visit-teal-text)",
    sub: "var(--mf-visit-teal-sub)",
    tag: "var(--mf-visit-teal-tag)",
  },
  amber: {
    bg: "var(--mf-visit-amber-bg)",
    border: "var(--mf-visit-amber-border)",
    text: "var(--mf-visit-amber-text)",
    sub: "var(--mf-visit-amber-sub)",
    tag: "var(--mf-visit-amber-tag)",
  },
  slate: {
    bg: "var(--mf-visit-slate-bg)",
    border: "var(--mf-visit-slate-border)",
    text: "var(--mf-visit-slate-text)",
    sub: "var(--mf-visit-slate-sub)",
    tag: "var(--mf-visit-slate-tag)",
  },
};

const VISIT_TYPE_KEY: Record<string, keyof typeof VISIT_PALETTE> = {
  "Follow-up": "blue",
  Consult: "teal",
  "New Patient": "blue",
  "Annual Exam": "teal",
  Cardiology: "teal",
  Dermatology: "amber",
  Procedure: "amber",
  "Telehealth Visit": "slate",
};

export function visitTypeStyle(type: string): VisitTypeStyle {
  return VISIT_PALETTE[VISIT_TYPE_KEY[type] ?? "slate"];
}

export type ProviderStatus = "fully_booked" | "available" | "in_session" | "off_today";

export const providerStatusColor: Record<ProviderStatus, string> = {
  fully_booked: "var(--mf-provider-fully_booked)",
  available: "var(--mf-provider-available)",
  in_session: "var(--mf-provider-in_session)",
  off_today: "var(--mf-provider-off_today)",
};
