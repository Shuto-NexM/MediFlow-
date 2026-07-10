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
import { useDemoSubmit } from "@/features/mediflow/lib/use-demo-submit";

const SPECIALTIES = ["Internal Medicine", "Cardiology", "Pediatrics", "Dermatology", "Orthopedics", "Dentistry", "Family Medicine", "Endocrinology"];

export function AddProviderDialog({ trigger }: { trigger: React.ReactElement }) {
  const { t } = useLocale();
  const { addProvider } = useMediflowStore();

  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [specialty, setSpecialty] = useState(SPECIALTIES[0]);
  const [showErrors, setShowErrors] = useState(false);
  const { isSubmitting, run } = useDemoSubmit();

  const canSubmit = name.trim();

  function reset() {
    setName("");
    setSpecialty(SPECIALTIES[0]);
    setShowErrors(false);
  }

  function submit() {
    if (!canSubmit) {
      setShowErrors(true);
      return;
    }
    run(() => {
      const provider = addProvider({ name: name.trim(), specialty: t.specialties[specialty] ?? specialty });
      toast.success(format(t.providers.createdToast, { name: provider.name }));
      setOpen(false);
      reset();
    });
  }

  return (
    <Dialog open={open} onOpenChange={(next) => { setOpen(next); if (!next) reset(); }}>
      <DialogTrigger render={trigger} />
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t.providers.addDialogTitle}</DialogTitle>
        </DialogHeader>
        <div className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="prov-name">{t.providers.nameLabel}</Label>
            <Input id="prov-name" value={name} onChange={(e) => setName(e.target.value)} placeholder={t.providers.namePlaceholder} aria-invalid={showErrors && !name.trim()} />
          </div>
          <div className="space-y-1.5">
            <Label>{t.providers.specialtyLabel}</Label>
            <Select value={specialty} onValueChange={(v) => setSpecialty(v ?? "")}>
              <SelectTrigger className="w-full">
                <SelectValue>{(v: string) => t.specialties[v] ?? v}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                {SPECIALTIES.map((s) => <SelectItem key={s} value={s}>{t.specialties[s] ?? s}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)} disabled={isSubmitting}>{t.demo.cancel}</Button>
          <Button onClick={submit} disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="size-4 animate-spin" />}
            {isSubmitting ? t.demo.saving : t.providers.submit}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
