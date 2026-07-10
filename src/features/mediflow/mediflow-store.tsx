"use client";

import * as React from "react";
import type { Appointment, AppointmentStatus, Patient, Provider, WaitlistEntry } from "@/features/mediflow/types";
import { businessHourSeeds } from "@/features/mediflow/mock/clinicSettings";
import { integrationSeeds } from "@/features/mediflow/mock/integrations";
import { notifPrefSeeds } from "@/features/mediflow/mock/clinicSettings";

export interface NewAppointmentInput {
  patientName: string;
  providerName: string;
  type: string;
  date: string;
  time: string;
  room: string;
  notes?: string;
}

export interface NewPatientInput {
  name: string;
  dob: string;
  phone: string;
  email: string;
  providerName: string;
}

export interface NewProviderInput {
  name: string;
  specialty: string;
}

export interface NewWaitlistInput {
  name: string;
  service: string;
  priority: "high" | "medium" | "low";
  providerName: string;
  dates: string;
}

export interface NewAppointmentTypeInput {
  name: string;
  duration: string;
  color: string;
}

export type PlanId = "starter" | "professional" | "enterprise";

interface MediflowStoreValue {
  extraAppointments: Appointment[];
  addAppointment: (input: NewAppointmentInput) => Appointment;
  appointmentOverrides: Record<string, Partial<Appointment>>;
  updateAppointment: (id: string, patch: Partial<Appointment>) => void;
  updateAppointmentStatus: (id: string, status: AppointmentStatus) => void;
  cancelledAppointmentIds: Set<string>;
  cancelAppointment: (id: string) => void;

  extraPatients: Patient[];
  addPatient: (input: NewPatientInput) => Patient;
  patientOverrides: Record<string, Partial<Patient>>;
  updatePatient: (id: string, patch: Partial<Patient>) => void;

  extraProviders: Provider[];
  addProvider: (input: NewProviderInput) => Provider;
  providerOverrides: Record<string, Partial<Provider>>;
  updateProvider: (id: string, patch: Partial<Provider>) => void;

  extraWaitlist: WaitlistEntry[];
  addToWaitlist: (input: NewWaitlistInput) => WaitlistEntry;
  offeredWaitlistIds: Set<string>;
  offerWaitlistSlot: (id: string) => void;

  extraAppointmentTypes: NewAppointmentTypeInput[];
  addAppointmentType: (input: NewAppointmentTypeInput) => void;

  currentPlanId: PlanId;
  changePlan: (id: PlanId) => void;

  readNotificationIds: Record<string, true>;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: (ids: string[]) => void;

  businessHourOverrides: Record<string, boolean>;
  toggleBusinessHour: (day: string) => void;

  notifPrefOverrides: Record<string, boolean>;
  toggleNotifPref: (key: string) => void;

  twoFactorEnabled: boolean;
  toggleTwoFactor: () => void;

  integrationOverrides: Record<string, boolean>;
  toggleIntegration: (id: string) => void;
}

const MediflowStoreContext = React.createContext<MediflowStoreValue | null>(null);

let apptCounter = 0;
let patientCounter = 0;
let providerCounter = 0;
let waitlistCounter = 0;

function initialsOf(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function MediflowStoreProvider({ children }: { children: React.ReactNode }) {
  const [extraAppointments, setExtraAppointments] = React.useState<Appointment[]>([]);
  const [appointmentOverrides, setAppointmentOverrides] = React.useState<Record<string, Partial<Appointment>>>({});
  const [cancelledAppointmentIds, setCancelledAppointmentIds] = React.useState<Set<string>>(new Set());

  const [extraPatients, setExtraPatients] = React.useState<Patient[]>([]);
  const [patientOverrides, setPatientOverrides] = React.useState<Record<string, Partial<Patient>>>({});

  const [extraProviders, setExtraProviders] = React.useState<Provider[]>([]);
  const [providerOverrides, setProviderOverrides] = React.useState<Record<string, Partial<Provider>>>({});

  const [extraWaitlist, setExtraWaitlist] = React.useState<WaitlistEntry[]>([]);
  const [offeredWaitlistIds, setOfferedWaitlistIds] = React.useState<Set<string>>(new Set());

  const [extraAppointmentTypes, setExtraAppointmentTypes] = React.useState<NewAppointmentTypeInput[]>([]);
  const [currentPlanId, setCurrentPlanId] = React.useState<PlanId>("professional");

  const [readNotificationIds, setReadNotificationIds] = React.useState<Record<string, true>>({});

  const [businessHourOverrides, setBusinessHourOverrides] = React.useState<Record<string, boolean>>({});
  const [notifPrefOverrides, setNotifPrefOverrides] = React.useState<Record<string, boolean>>({});
  const [twoFactorEnabled, setTwoFactorEnabled] = React.useState(true);
  const [integrationOverrides, setIntegrationOverrides] = React.useState<Record<string, boolean>>({});

  const addAppointment = React.useCallback((input: NewAppointmentInput): Appointment => {
    apptCounter += 1;
    const [h, m] = input.time.split(":").map((n) => parseInt(n, 10));
    const appointment: Appointment = {
      id: `apt-new-${apptCounter}`,
      date: input.date,
      time: input.time,
      startHour: (h || 9) + (m || 0) / 60,
      durationMinutes: 30,
      patientId: `apt-new-patient-${apptCounter}`,
      patientName: input.patientName,
      providerId: `apt-new-provider-${apptCounter}`,
      providerName: input.providerName,
      type: input.type,
      status: "confirmed",
      room: input.room,
      notes: input.notes,
    };
    setExtraAppointments((prev) => [appointment, ...prev]);
    return appointment;
  }, []);

  const updateAppointment = React.useCallback((id: string, patch: Partial<Appointment>) => {
    setAppointmentOverrides((prev) => ({ ...prev, [id]: { ...prev[id], ...patch } }));
  }, []);

  const updateAppointmentStatus = React.useCallback((id: string, status: AppointmentStatus) => {
    setAppointmentOverrides((prev) => ({ ...prev, [id]: { ...prev[id], status } }));
  }, []);

  const cancelAppointment = React.useCallback((id: string) => {
    setCancelledAppointmentIds((prev) => new Set(prev).add(id));
    setAppointmentOverrides((prev) => ({ ...prev, [id]: { ...prev[id], status: "cancelled" } }));
  }, []);

  const addPatient = React.useCallback((input: NewPatientInput): Patient => {
    patientCounter += 1;
    const patient: Patient = {
      id: `pat-new-${patientCounter}`,
      name: input.name,
      initials: initialsOf(input.name),
      dob: input.dob,
      age: 0,
      mrn: `1010${(patientCounter + 40).toString().padStart(2, "0")}`,
      phone: input.phone,
      email: input.email,
      address: "",
      emergencyContact: "",
      status: "active",
      noShowRisk: "low",
      assignedProviderId: "",
      assignedProviderName: input.providerName,
      lastVisit: "—",
      nextAppointment: null,
      insurance: {
        provider: "",
        memberId: "",
        groupNumber: "",
        coverage: "",
        copay: "",
        expires: "",
      },
    };
    setExtraPatients((prev) => [patient, ...prev]);
    return patient;
  }, []);

  const updatePatient = React.useCallback((id: string, patch: Partial<Patient>) => {
    setPatientOverrides((prev) => ({ ...prev, [id]: { ...prev[id], ...patch } }));
    setExtraPatients((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }, []);

  const addProvider = React.useCallback((input: NewProviderInput): Provider => {
    providerCounter += 1;
    const provider: Provider = {
      id: `prov-new-${providerCounter}`,
      name: input.name,
      initials: initialsOf(input.name),
      specialty: input.specialty,
      status: "available",
      workloadPct: 0,
      workloadLabel: "0 / 8",
      todayCount: 0,
      leave: "",
    };
    setExtraProviders((prev) => [provider, ...prev]);
    return provider;
  }, []);

  const updateProvider = React.useCallback((id: string, patch: Partial<Provider>) => {
    setProviderOverrides((prev) => ({ ...prev, [id]: { ...prev[id], ...patch } }));
    setExtraProviders((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }, []);

  const addToWaitlist = React.useCallback((input: NewWaitlistInput): WaitlistEntry => {
    waitlistCounter += 1;
    const entry: WaitlistEntry = {
      id: `wl-new-${waitlistCounter}`,
      patientName: input.name,
      service: input.service,
      priority: input.priority,
      providerName: input.providerName,
      dates: input.dates,
      aiNote: "",
    };
    setExtraWaitlist((prev) => [entry, ...prev]);
    return entry;
  }, []);

  const offerWaitlistSlot = React.useCallback((id: string) => {
    setOfferedWaitlistIds((prev) => new Set(prev).add(id));
  }, []);

  const addAppointmentType = React.useCallback((input: NewAppointmentTypeInput) => {
    setExtraAppointmentTypes((prev) => [input, ...prev]);
  }, []);

  const changePlan = React.useCallback((id: PlanId) => {
    setCurrentPlanId(id);
  }, []);

  const markNotificationRead = React.useCallback((id: string) => {
    setReadNotificationIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }, []);

  const markAllNotificationsRead = React.useCallback((ids: string[]) => {
    setReadNotificationIds((prev) => {
      const next = { ...prev };
      for (const id of ids) next[id] = true;
      return next;
    });
  }, []);

  const toggleBusinessHour = React.useCallback((day: string) => {
    setBusinessHourOverrides((prev) => {
      const seed = businessHourSeeds.find((h) => h.day === day);
      const current = prev[day] ?? seed?.open ?? true;
      return { ...prev, [day]: !current };
    });
  }, []);

  const toggleNotifPref = React.useCallback((key: string) => {
    setNotifPrefOverrides((prev) => {
      const seed = notifPrefSeeds.find((n) => n.key === key);
      const current = prev[key] ?? seed?.on ?? true;
      return { ...prev, [key]: !current };
    });
  }, []);

  const toggleTwoFactor = React.useCallback(() => {
    setTwoFactorEnabled((prev) => !prev);
  }, []);

  const toggleIntegration = React.useCallback((id: string) => {
    setIntegrationOverrides((prev) => {
      const seed = integrationSeeds.find((i) => i.id === id);
      const current = prev[id] ?? seed?.connected ?? false;
      return { ...prev, [id]: !current };
    });
  }, []);

  const value = React.useMemo<MediflowStoreValue>(
    () => ({
      extraAppointments,
      addAppointment,
      appointmentOverrides,
      updateAppointment,
      updateAppointmentStatus,
      cancelledAppointmentIds,
      cancelAppointment,
      extraPatients,
      addPatient,
      patientOverrides,
      updatePatient,
      extraProviders,
      addProvider,
      providerOverrides,
      updateProvider,
      extraWaitlist,
      addToWaitlist,
      offeredWaitlistIds,
      offerWaitlistSlot,
      extraAppointmentTypes,
      addAppointmentType,
      currentPlanId,
      changePlan,
      readNotificationIds,
      markNotificationRead,
      markAllNotificationsRead,
      businessHourOverrides,
      toggleBusinessHour,
      notifPrefOverrides,
      toggleNotifPref,
      twoFactorEnabled,
      toggleTwoFactor,
      integrationOverrides,
      toggleIntegration,
    }),
    [
      extraAppointments,
      addAppointment,
      appointmentOverrides,
      updateAppointment,
      updateAppointmentStatus,
      cancelledAppointmentIds,
      cancelAppointment,
      extraPatients,
      addPatient,
      patientOverrides,
      updatePatient,
      extraProviders,
      addProvider,
      providerOverrides,
      updateProvider,
      extraWaitlist,
      addToWaitlist,
      offeredWaitlistIds,
      offerWaitlistSlot,
      extraAppointmentTypes,
      addAppointmentType,
      currentPlanId,
      changePlan,
      readNotificationIds,
      markNotificationRead,
      markAllNotificationsRead,
      businessHourOverrides,
      toggleBusinessHour,
      notifPrefOverrides,
      toggleNotifPref,
      twoFactorEnabled,
      toggleTwoFactor,
      integrationOverrides,
      toggleIntegration,
    ]
  );

  return <MediflowStoreContext.Provider value={value}>{children}</MediflowStoreContext.Provider>;
}

export function useMediflowStore() {
  const ctx = React.useContext(MediflowStoreContext);
  if (!ctx) throw new Error("useMediflowStore must be used within a MediflowStoreProvider");
  return ctx;
}
