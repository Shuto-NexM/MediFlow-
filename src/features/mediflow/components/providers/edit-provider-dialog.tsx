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
import type { Provider } from "@/features/mediflow/types";

const SPECIALTIES = ["Internal Medicine", "Cardiology", "Pediatrics", "Dermatology", "Orthopedics", "Dentistry", "Family Medicine", "Endocrinology"];

export function EditProviderDialog({
  provider,
  open,
  onOpenChange,
}: {
  provider: Provider;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { t } = useLocale();
  const { updateProvider } = useMediflowStore();

  const [name, setName] = useState(provider.name);
  const [specialty, setSpecialty] = useState(provider.specialty);
  const { isSubmitting, run } = useDemoSubmit();

  function submit() {
    run(() => {
      const finalName = name.trim() || provider.name;
      updateProvider(provider.id, { name: finalName, specialty });
      toast.success(format(t.providers.updatedToast, { name: finalName }));
      onOpenChange(false);
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t.providers.editDialogTitle}</DialogTitle>
        </DialogHeader>
        <div className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="ev-name">{t.providers.nameLabel}</Label>
            <Input id="ev-name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label>{t.providers.specialtyLabel}</Label>
            <Select value={specialty} onValueChange={(v) => setSpecialty(v ?? specialty)}>
              <SelectTrigger className="w-full">
                <SelectValue>{(v: string) => t.specialties[v] ?? v}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                {SPECIALTIES.map((s) => <SelectItem key={s} value={s}>{t.specialties[s] ?? s}</SelectItem>)}
                {!SPECIALTIES.includes(specialty) && (
                  <SelectItem value={specialty}>{specialty}</SelectItem>
                )}
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isSubmitting}>{t.demo.cancel}</Button>
          <Button onClick={submit} disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="size-4 animate-spin" />}
            {isSubmitting ? t.demo.saving : t.providers.editSubmit}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
