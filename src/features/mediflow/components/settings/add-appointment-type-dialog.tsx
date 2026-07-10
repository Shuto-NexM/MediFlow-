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
import { useLocale, format } from "@/lib/i18n/locale-context";
import { useMediflowStore } from "@/features/mediflow/mediflow-store";
import { useDemoSubmit } from "@/features/mediflow/lib/use-demo-submit";

const COLOR_OPTIONS = [
  "oklch(0.6 0.13 250)",
  "oklch(0.65 0.12 165)",
  "oklch(0.65 0.1 200)",
  "oklch(0.6 0.12 40)",
  "oklch(0.65 0.1 300)",
  "oklch(0.65 0.13 80)",
];

export function AddAppointmentTypeDialog({ trigger }: { trigger: React.ReactElement }) {
  const { t } = useLocale();
  const { addAppointmentType } = useMediflowStore();

  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [duration, setDuration] = useState("30");
  const [color, setColor] = useState(COLOR_OPTIONS[0]);
  const [showErrors, setShowErrors] = useState(false);
  const { isSubmitting, run } = useDemoSubmit();

  const canSubmit = name.trim();

  function reset() {
    setName("");
    setDuration("30");
    setColor(COLOR_OPTIONS[0]);
    setShowErrors(false);
  }

  function submit() {
    if (!canSubmit) {
      setShowErrors(true);
      return;
    }
    run(() => {
      const durationLabel = `${parseInt(duration, 10) || 30} min`;
      addAppointmentType({ name: name.trim(), duration: durationLabel, color });
      toast.success(format(t.settings.typeAddedToast, { name: name.trim() }));
      setOpen(false);
      reset();
    });
  }

  return (
    <Dialog open={open} onOpenChange={(next) => { setOpen(next); if (!next) reset(); }}>
      <DialogTrigger render={trigger} />
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>{t.settings.addTypeDialogTitle}</DialogTitle>
        </DialogHeader>
        <div className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="at-name">{t.settings.typeNameLabel}</Label>
            <Input id="at-name" value={name} onChange={(e) => setName(e.target.value)} placeholder={t.settings.typeNamePlaceholder} aria-invalid={showErrors && !name.trim()} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="at-duration">{t.settings.typeDurationLabel}</Label>
            <Input id="at-duration" type="number" min={5} step={5} value={duration} onChange={(e) => setDuration(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label>{t.settings.typeColorLabel}</Label>
            <div className="flex gap-2">
              {COLOR_OPTIONS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className="size-7 rounded-full transition-transform"
                  style={{ background: c, outline: color === c ? "2px solid var(--foreground)" : "none", outlineOffset: 2 }}
                  aria-label={c}
                />
              ))}
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)} disabled={isSubmitting}>{t.demo.cancel}</Button>
          <Button onClick={submit} disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="size-4 animate-spin" />}
            {isSubmitting ? t.demo.saving : t.settings.addTypeSubmit}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
