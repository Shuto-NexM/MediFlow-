"use client";

import * as React from "react";
import type { Appointment } from "@/features/mediflow/types";
import { getTodayAppointments, getAppointmentsForDate, getAppointmentsForWeek, getAppointmentsForPatient } from "@/features/mediflow/mock/appointments";
import { useMediflowStore } from "@/features/mediflow/mediflow-store";

function applyOverrides(
  list: Appointment[],
  overrides: Record<string, Partial<Appointment>>
): Appointment[] {
  return list.map((a) => (overrides[a.id] ? { ...a, ...overrides[a.id] } : a));
}

export function useLiveAppointments(base: "today" | "week" | { date: string } | { patientId: string }) {
  const { extraAppointments, appointmentOverrides } = useMediflowStore();

  return React.useMemo(() => {
    let list: Appointment[];
    if (base === "today") list = getTodayAppointments();
    else if (base === "week") list = getAppointmentsForWeek();
    else if ("date" in base) list = getAppointmentsForDate(base.date);
    else list = getAppointmentsForPatient(base.patientId);

    const merged = applyOverrides(list, appointmentOverrides);
    const extras = base === "today" || base === "week" ? extraAppointments : [];
    return [...applyOverrides(extras, appointmentOverrides), ...merged];
  }, [base, extraAppointments, appointmentOverrides]);
}
