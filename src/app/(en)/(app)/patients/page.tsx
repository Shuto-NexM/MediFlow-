"use client";

import { Plus } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { useLocale, format } from "@/lib/i18n/locale-context";
import { getPatients } from "@/features/mediflow/mock/patients";
import { AddPatientDialog } from "@/features/mediflow/components/patients/add-patient-dialog";
import { PatientsTable } from "@/features/mediflow/components/patients/patients-table";

export default function PatientsPage() {
  const { locale, t } = useLocale();
  const patients = getPatients(locale);

  return (
    <div className="px-9 py-7 pb-16">
      <PageHeader
        className="border-b-0 px-0 pb-5 pt-0 sm:px-0"
        title={t.patients.title}
        description={format(t.patients.subtitle, { count: patients.length })}
        actions={
          <AddPatientDialog
            trigger={
              <Button size="lg" className="gap-1.5">
                <Plus className="size-4" /> {t.patients.addPatient.replace("+ ", "")}
              </Button>
            }
          />
        }
      />
      <PatientsTable />
    </div>
  );
}
