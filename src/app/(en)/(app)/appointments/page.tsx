"use client";

import { Suspense } from "react";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { useLocale, format } from "@/lib/i18n/locale-context";
import { getTodayAppointments } from "@/features/mediflow/mock/appointments";
import { getProviders } from "@/features/mediflow/mock/providers";
import { NewAppointmentDialog } from "@/features/mediflow/components/appointments/appointment-dialogs";
import { AppointmentsTable } from "@/features/mediflow/components/appointments/appointments-table";

function AppointmentsPageContent() {
  const { locale, t } = useLocale();
  const today = getTodayAppointments();
  const providerCount = new Set(today.map((a) => a.providerId)).size;
  const providers = getProviders(locale);

  return (
    <div className="px-9 py-7 pb-16">
      <PageHeader
        className="border-b-0 px-0 pb-5 pt-0 sm:px-0"
        title={t.appointments.title}
        description={format(t.appointments.subtitle, { count: today.length, providers: providerCount || providers.length })}
        actions={
          <NewAppointmentDialog
            trigger={
              <Button size="lg" className="gap-1.5">
                <Plus className="size-4" /> {t.appointments.newAppointment.replace("+ ", "")}
              </Button>
            }
          />
        }
      />
      <AppointmentsTable />
    </div>
  );
}

export default function AppointmentsPage() {
  return (
    <Suspense fallback={null}>
      <AppointmentsPageContent />
    </Suspense>
  );
}
