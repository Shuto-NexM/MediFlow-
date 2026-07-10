"use client";

import { toast } from "sonner";
import { Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { useLocale, format } from "@/lib/i18n/locale-context";
import { useMediflowStore } from "@/features/mediflow/mediflow-store";
import { useDemoSubmit } from "@/features/mediflow/lib/use-demo-submit";
import type { WaitlistEntry } from "@/features/mediflow/types";

export function OfferSlotDialog({
  entry,
  open,
  onOpenChange,
}: {
  entry: WaitlistEntry;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { t } = useLocale();
  const { offerWaitlistSlot } = useMediflowStore();
  const { isSubmitting, run } = useDemoSubmit();

  function confirm() {
    run(() => {
      offerWaitlistSlot(entry.id);
      toast.success(format(t.waitlist.offeredToast, { name: entry.patientName }));
      onOpenChange(false);
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t.waitlist.offerDialogTitle}</DialogTitle>
          <DialogDescription>
            {format(t.waitlist.offerDialogDescription, { provider: entry.providerName, name: entry.patientName })}
          </DialogDescription>
        </DialogHeader>
        <div className="rounded-xl p-3.5" style={{ background: "var(--mf-suggested-bg)" }}>
          <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide" style={{ color: "var(--mf-suggested-fg)" }}>
            <Sparkles className="size-3" /> {t.waitlist.offerSuggestedTime}
          </div>
          <div className="text-[13px] leading-relaxed" style={{ color: "var(--mf-suggested-text)" }}>{entry.aiNote || entry.dates}</div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isSubmitting}>{t.demo.cancel}</Button>
          <Button onClick={confirm} disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="size-4 animate-spin" />}
            {t.waitlist.offerConfirm}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
