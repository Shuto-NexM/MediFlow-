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
import { useLocale, format } from "@/lib/i18n/locale-context";
import { useMediflowStore } from "@/features/mediflow/mediflow-store";
import { useDemoSubmit } from "@/features/mediflow/lib/use-demo-submit";
import type { Patient } from "@/features/mediflow/types";

export function EditPatientDialog({
  patient,
  open,
  onOpenChange,
}: {
  patient: Patient;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { t } = useLocale();
  const { updatePatient } = useMediflowStore();

  const [name, setName] = useState(patient.name);
  const [phone, setPhone] = useState(patient.phone);
  const [email, setEmail] = useState(patient.email);
  const [address, setAddress] = useState(patient.address);
  const [emergencyContact, setEmergencyContact] = useState(patient.emergencyContact);
  const { isSubmitting, run } = useDemoSubmit();

  function submit() {
    run(() => {
      updatePatient(patient.id, {
        name: name.trim() || patient.name,
        phone: phone.trim(),
        email: email.trim(),
        address: address.trim(),
        emergencyContact: emergencyContact.trim(),
      });
      toast.success(format(t.patientDetail.updatedToast, { name: name.trim() || patient.name }));
      onOpenChange(false);
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t.patientDetail.editDialogTitle}</DialogTitle>
        </DialogHeader>
        <div className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="ep-name">{t.patients.nameLabel}</Label>
            <Input id="ep-name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="ep-phone">{t.patients.phoneLabel}</Label>
              <Input id="ep-phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ep-email">{t.patients.emailLabel}</Label>
              <Input id="ep-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ep-address">{t.patientDetail.fieldAddress}</Label>
            <Input id="ep-address" value={address} onChange={(e) => setAddress(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ep-emergency">{t.patientDetail.fieldEmergencyContact}</Label>
            <Input id="ep-emergency" value={emergencyContact} onChange={(e) => setEmergencyContact(e.target.value)} />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isSubmitting}>{t.demo.cancel}</Button>
          <Button onClick={submit} disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="size-4 animate-spin" />}
            {isSubmitting ? t.demo.saving : t.patientDetail.editSubmit}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
