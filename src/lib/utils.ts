import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { Locale } from "@/lib/i18n/dictionaries"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const NOW = new Date("2026-07-05T16:00:00Z").getTime();

/** ISO timestamp for "right now" on the app's fixed demo clock — use instead of `new Date()` for locally-created data so timeAgo() stays consistent. */
export function nowIso(): string {
  return new Date(NOW).toISOString();
}

export function timeAgo(iso: string, locale: Locale = "en"): string {
  const diffMs = NOW - new Date(iso).getTime();
  const minutes = Math.round(diffMs / 60000);

  if (locale === "ja") {
    if (minutes < 1) return "たった今";
    if (minutes < 60) return `${minutes}分前`;
    const hours = Math.round(minutes / 60);
    if (hours < 24) return `${hours}時間前`;
    const days = Math.round(hours / 24);
    return `${days}日前`;
  }

  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  return `${days}d ago`;
}
