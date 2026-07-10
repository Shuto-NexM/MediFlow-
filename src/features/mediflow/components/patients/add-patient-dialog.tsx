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

export function AddPatientDialog({ trigger }: { trigger: React.ReactElement }) {
  const { locale, t } = useLocale();
  const { addPatient } = useMediflowStore();
  const providers = getProviders(locale);

  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [providerId, setProviderId] = useState("");
  const [showErrors, setShowErrors] = useState(false);
  const { isSubmitting, run } = useDemoSubmit();

  const canSubmit = name.trim() && dob.trim();

  function reset() {
    setName("");
    setDob("");
    setPhone("");
    setEmail("");
    setProviderId("");
    setShowErrors(false);
  }

  function submit() {
    if (!canSubmit) {
      setShowErrors(true);
      return;
    }
    run(() => {
      const provider = providers.find((p) => p.id === providerId);
      const patient = addPatient({
        name: name.trim(),
        dob: dob.trim(),
        phone: phone.trim(),
        email: email.trim(),
        providerName: provider?.name ?? "",
      });
      toast.success(format(t.patients.createdToast, { name: patient.name }));
      setOpen(false);
      reset();
    });
  }

  return (
    <Dialog open={open} onOpenChange={(next) => { setOpen(next); if (!next) reset(); }}>
      <DialogTrigger render={trigger} />
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t.patients.addDialogTitle}</DialogTitle>
        </DialogHeader>
        <div className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="p-name">{t.patients.nameLabel}</Label>
            <Input id="p-name" value={name} onChange={(e) => setName(e.target.value)} placeholder={t.patients.namePlaceholder} aria-invalid={showErrors && !name.trim()} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="p-dob">{t.patients.dobLabel}</Label>
              <Input id="p-dob" type="date" value={dob} onChange={(e) => setDob(e.target.value)} aria-invalid={showErrors && !dob.trim()} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="p-phone">{t.patients.phoneLabel}</Label>
              <Input id="p-phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="(555) 000-0000" />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="p-email">{t.patients.emailLabel}</Label>
            <Input id="p-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="patient@email.com" />
          </div>
          <div className="space-y-1.5">
            <Label>{t.patients.providerLabel}</Label>
            <Select value={providerId} onValueChange={(v) => setProviderId(v ?? "")}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder={t.appointments.providerPlaceholder}>
                  {(v: string) => (v ? providers.find((p) => p.id === v)?.name ?? v : t.appointments.providerPlaceholder)}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {providers.map((p) => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)} disabled={isSubmitting}>{t.demo.cancel}</Button>
          <Button onClick={submit} disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="size-4 animate-spin" />}
            {isSubmitting ? t.demo.saving : t.patients.submit}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
