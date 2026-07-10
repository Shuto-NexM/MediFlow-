"use client";

import { useParams } from "next/navigation";
import { PatientDetailView } from "@/features/mediflow/components/patients/patient-detail-view";

export default function PatientDetailPage() {
  const params = useParams<{ id: string }>();
  return <PatientDetailView id={params.id} />;
}
