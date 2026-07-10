"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useLocale, format } from "@/lib/i18n/locale-context";
import { useMediflowStore } from "@/features/mediflow/mediflow-store";
import { getProviders } from "@/features/mediflow/mock/providers";
import { useDemoSubmit } from "@/features/mediflow/lib/use-demo-submit";
import type { Priority } from "@/features/mediflow/types";

export function AddToWaitlistDialog({ trigger }: { trigger: React.ReactElement }) {
  const { locale, t } = useLocale();
  const { addToWaitlist } = useMediflowStore();
  const providers = getProviders(locale);

  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [service, setService] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [providerId, setProviderId] = useState("any");
  const [dates, setDates] = useState("");
  const [showErrors, setShowErrors] = useState(false);
  const { isSubmitting, run } = useDemoSubmit();

  const canSubmit = name.trim() && service.trim();

  function reset() {
    setName("");
    setService("");
    setPriority("medium");
    setProviderId("any");
    setDates("");
    setShowErrors(false);
  }

  function submit() {
    if (!canSubmit) {
      setShowErrors(true);
      return;
    }
    run(() => {
      const provider = providers.find((p) => p.id === providerId);
      const entry = addToWaitlist({
        name: name.trim(),
        service: service.trim(),
        priority,
        providerName: provider?.name ?? (locale === "ja" ? "指定なし" : "Any available"),
        dates: dates.trim() || (locale === "ja" ? "希望日時なし" : "No preference"),
      });
      toast.success(format(t.waitlist.createdToast, { name: entry.patientName }));
      setOpen(false);
      reset();
    });
  }

  return (
    <Dialog open={open} onOpenChange={(next) => { setOpen(next); if (!next) reset(); }}>
      <DialogTrigger render={trigger} />
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t.waitlist.addDialogTitle}</DialogTitle>
        </DialogHeader>
        <div className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="wl-name">{t.waitlist.nameLabel}</Label>
            <Input id="wl-name" value={name} onChange={(e) => setName(e.target.value)} placeholder={t.waitlist.namePlaceholder} aria-invalid={showErrors && !name.trim()} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="wl-service">{t.waitlist.serviceLabel}</Label>
            <Input id="wl-service" value={service} onChange={(e) => setService(e.target.value)} aria-invalid={showErrors && !service.trim()} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>{t.waitlist.priorityLabel}</Label>
              <Select value={priority} onValueChange={(v) => setPriority(v as Priority)}>
                <SelectTrigger className="w-full">
                  <SelectValue>{(v: Priority) => t.priority[v]}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="high">{t.priority.high}</SelectItem>
                  <SelectItem value="medium">{t.priority.medium}</SelectItem>
                  <SelectItem value="low">{t.priority.low}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>{t.waitlist.providerLabel}</Label>
              <Select value={providerId} onValueChange={(v) => setProviderId(v ?? "")}>
                <SelectTrigger className="w-full">
                  <SelectValue>{(v: string) => (v === "any" ? t.appointments.allProviders : providers.find((p) => p.id === v)?.name ?? v)}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">{t.appointments.allProviders}</SelectItem>
                  {providers.map((p) => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="wl-dates">{t.waitlist.datesLabel}</Label>
            <Input id="wl-dates" value={dates} onChange={(e) => setDates(e.target.value)} placeholder={t.waitlist.datesPlaceholder} />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)} disabled={isSubmitting}>{t.demo.cancel}</Button>
          <Button onClick={submit} disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="size-4 animate-spin" />}
            {isSubmitting ? t.demo.saving : t.waitlist.submit}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
