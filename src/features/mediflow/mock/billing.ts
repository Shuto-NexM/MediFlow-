import type { Locale } from "@/lib/i18n/dictionaries";
import type { InvoiceRecord } from "@/features/mediflow/types";

export const billingSummary = {
  paymentLast4: "4821",
  paymentExpires: "08/2028",
  providersUsed: 9,
  providersLimit: 12,
  smsUsed: 640,
  smsLimit: 1000,
  storageUsedGb: 2.1,
  storageLimitGb: 10,
};

const invoiceSeeds: InvoiceRecord[] = [
  { date: "Jul 1, 2026", amount: "$349.00" },
  { date: "Jun 1, 2026", amount: "$349.00" },
  { date: "May 1, 2026", amount: "$349.00" },
];

const invoiceSeedsJa: InvoiceRecord[] = [
  { date: "2026年7月1日", amount: "$349.00" },
  { date: "2026年6月1日", amount: "$349.00" },
  { date: "2026年5月1日", amount: "$349.00" },
];

export function getInvoices(locale: Locale): InvoiceRecord[] {
  return locale === "ja" ? invoiceSeedsJa : invoiceSeeds;
}
