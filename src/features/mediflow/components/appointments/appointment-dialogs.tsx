"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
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
import { useLivePatients } from "@/features/mediflow/lib/use-patients";
import { useLiveProviders } from "@/features/mediflow/lib/use-providers";
import { useDemoSubmit } from "@/features/mediflow/lib/use-demo-submit";
import type { Appointment, AppointmentStatus } from "@/features/mediflow/types";

const VISIT_TYPES = ["Follow-up", "Consult", "New Patient", "Annual Exam", "Cardiology", "Dermatology", "Procedure", "Telehealth Visit"];
const ROOMS = ["R1", "R2", "R3", "R4", "R5", "R6"];
const STATUSES: AppointmentStatus[] = ["confirmed", "checked_in", "in_progress", "waiting", "completed", "cancelled", "no_show"];

export function NewAppointmentDialog({
  trigger,
  defaultDate,
  defaultPatientId,
}: {
  trigger: React.ReactElement;
  defaultDate?: string;
  defaultPatientId?: string;
}) {
  const { t } = useLocale();
  const { addAppointment } = useMediflowStore();
  const patients = useLivePatients();
  const providers = useLiveProviders();

  const [open, setOpen] = useState(false);
  const [patientId, setPatientId] = useState(defaultPatientId ?? "");
  const [providerId, setProviderId] = useState("");
  const [type, setType] = useState(VISIT_TYPES[0]);
  const [date, setDate] = useState(defaultDate ?? "2026-07-09");
  const [time, setTime] = useState("9:00");
  const [room, setRoom] = useState(ROOMS[0]);
  const [notes, setNotes] = useState("");
  const [showErrors, setShowErrors] = useState(false);
  const { isSubmitting, run } = useDemoSubmit();

  const canSubmit = patientId && providerId;

  function reset() {
    setPatientId(defaultPatientId ?? "");
    setProviderId("");
    setType(VISIT_TYPES[0]);
    setDate(defaultDate ?? "2026-07-09");
    setTime("9:00");
    setRoom(ROOMS[0]);
    setNotes("");
    setShowErrors(false);
  }

  function submit() {
    if (!canSubmit) {
      setShowErrors(true);
      return;
    }
    run(() => {
      const patient = patients.find((p) => p.id === patientId);
      const provider = providers.find((p) => p.id === providerId);
      addAppointment({
        patientName: patient?.name ?? "",
        providerName: provider?.name ?? "",
        type,
        date,
        time,
        room,
        notes: notes.trim() || undefined,
      });
      toast.success(format(t.appointments.createdToast, { patient: patient?.name ?? "" }));
      setOpen(false);
      reset();
    });
  }

  return (
    <Dialog open={open} onOpenChange={(next) => { setOpen(next); if (!next) reset(); }}>
      <DialogTrigger render={trigger} />
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{t.appointments.newDialogTitle}</DialogTitle>
        </DialogHeader>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>{t.appointments.patientLabel}</Label>
              <Select value={patientId} onValueChange={(v) => setPatientId(v ?? "")}>
                <SelectTrigger className="w-full" aria-invalid={showErrors && !patientId}>
                  <SelectValue placeholder={t.appointments.patientPlaceholder}>
                    {(v: string) => (v ? patients.find((p) => p.id === v)?.name ?? v : t.appointments.patientPlaceholder)}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {patients.map((p) => (
                    <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>{t.appointments.providerLabel}</Label>
              <Select value={providerId} onValueChange={(v) => setProviderId(v ?? "")}>
                <SelectTrigger className="w-full" aria-invalid={showErrors && !providerId}>
                  <SelectValue placeholder={t.appointments.providerPlaceholder}>
                    {(v: string) => (v ? providers.find((p) => p.id === v)?.name ?? v : t.appointments.providerPlaceholder)}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {providers.map((p) => (
                    <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1.5">
              <Label>{t.appointments.dateLabel}</Label>
              <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label>{t.appointments.timeLabel}</Label>
              <Input type="text" value={time} onChange={(e) => setTime(e.target.value)} placeholder="9:00" />
            </div>
            <div className="space-y-1.5">
              <Label>{t.appointments.roomLabel}</Label>
              <Select value={room} onValueChange={(v) => setRoom(v ?? "")}>
                <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {ROOMS.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>{t.appointments.typeLabel}</Label>
            <Select value={type} onValueChange={(v) => setType(v ?? "")}>
              <SelectTrigger className="w-full">
                <SelectValue>{(v: string) => t.visitTypes[v] ?? v}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                {VISIT_TYPES.map((v) => <SelectItem key={v} value={v}>{t.visitTypes[v] ?? v}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>{t.appointments.notesLabel}</Label>
            <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={t.appointments.notesPlaceholder} />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)} disabled={isSubmitting}>{t.demo.cancel}</Button>
          <Button onClick={submit} disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="size-4 animate-spin" />}
            {isSubmitting ? t.demo.saving : t.appointments.submitNew}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function EditAppointmentDialog({
  trigger,
  appointment,
  open: controlledOpen,
  onOpenChange: setControlledOpen,
}: {
  trigger?: React.ReactElement;
  appointment: Appointment;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const { t } = useLocale();
  const { updateAppointment } = useMediflowStore();
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const open = controlledOpen ?? uncontrolledOpen;
  const setOpen = setControlledOpen ?? setUncontrolledOpen;

  const [type, setType] = useState(appointment.type);
  const [date, setDate] = useState(appointment.date);
  const [time, setTime] = useState(appointment.time);
  const [room, setRoom] = useState(appointment.room);
  const [status, setStatus] = useState<AppointmentStatus>(appointment.status);
  const [notes, setNotes] = useState(appointment.notes ?? "");
  const { isSubmitting, run } = useDemoSubmit();

  function submit() {
    run(() => {
      updateAppointment(appointment.id, { type, date, time, room, status, notes: notes.trim() || undefined });
      toast.success(format(t.appointments.updatedToast, { patient: appointment.patientName }));
      setOpen(false);
    });
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {trigger && <DialogTrigger render={trigger} />}
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{t.appointments.editDialogTitle}</DialogTitle>
          <DialogDescription>{appointment.patientName} · {appointment.providerName}</DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1.5">
              <Label>{t.appointments.dateLabel}</Label>
              <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label>{t.appointments.timeLabel}</Label>
              <Input type="text" value={time} onChange={(e) => setTime(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label>{t.appointments.roomLabel}</Label>
              <Select value={room} onValueChange={(v) => setRoom(v ?? "")}>
                <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {ROOMS.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>{t.appointments.typeLabel}</Label>
              <Select value={type} onValueChange={(v) => setType(v ?? "")}>
                <SelectTrigger className="w-full">
                  <SelectValue>{(v: string) => t.visitTypes[v] ?? v}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {VISIT_TYPES.map((v) => <SelectItem key={v} value={v}>{t.visitTypes[v] ?? v}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>{t.appointments.statusLabel}</Label>
              <Select value={status} onValueChange={(v) => setStatus(v as AppointmentStatus)}>
                <SelectTrigger className="w-full">
                  <SelectValue>{(v: AppointmentStatus) => t.status[v]}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {STATUSES.map((s) => <SelectItem key={s} value={s}>{t.status[s]}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>{t.appointments.notesLabel}</Label>
            <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={t.appointments.notesPlaceholder} />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)} disabled={isSubmitting}>{t.demo.cancel}</Button>
          <Button onClick={submit} disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="size-4 animate-spin" />}
            {isSubmitting ? t.demo.saving : t.appointments.submitEdit}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function CancelAppointmentDialog({
  appointment,
  open,
  onOpenChange,
}: {
  appointment: Appointment;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { t } = useLocale();
  const { cancelAppointment } = useMediflowStore();
  const { isSubmitting, run } = useDemoSubmit();

  function confirm() {
    run(() => {
      cancelAppointment(appointment.id);
      toast.success(format(t.appointments.cancelledToast, { patient: appointment.patientName }));
      onOpenChange(false);
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t.appointments.cancelDialogTitle}</DialogTitle>
          <DialogDescription>
            {format(t.appointments.cancelDialogDescription, {
              patient: appointment.patientName,
              type: t.visitTypes[appointment.type] ?? appointment.type,
              time: appointment.time,
            })}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isSubmitting}>
            {t.appointments.cancelDialogKeep}
          </Button>
          <Button variant="destructive" onClick={confirm} disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="size-4 animate-spin" />}
            {t.appointments.cancelDialogConfirm}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
