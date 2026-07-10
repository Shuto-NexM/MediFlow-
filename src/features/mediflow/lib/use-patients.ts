"use client";

import * as React from "react";
import type { Patient } from "@/features/mediflow/types";
import { getPatients, getPatientById } from "@/features/mediflow/mock/patients";
import { useMediflowStore } from "@/features/mediflow/mediflow-store";
import { useLocale } from "@/lib/i18n/locale-context";

export function useLivePatients(): Patient[] {
  const { locale } = useLocale();
  const { extraPatients, patientOverrides } = useMediflowStore();

  return React.useMemo(() => {
    const base = getPatients(locale).map((p) => (patientOverrides[p.id] ? { ...p, ...patientOverrides[p.id] } : p));
    return [...extraPatients, ...base];
  }, [locale, extraPatients, patientOverrides]);
}

export function useLivePatient(id: string): Patient | undefined {
  const { locale } = useLocale();
  const { extraPatients, patientOverrides } = useMediflowStore();

  return React.useMemo(() => {
    const extra = extraPatients.find((p) => p.id === id);
    if (extra) return extra;
    const base = getPatientById(locale, id);
    if (!base) return undefined;
    return patientOverrides[id] ? { ...base, ...patientOverrides[id] } : base;
  }, [locale, id, extraPatients, patientOverrides]);
}
