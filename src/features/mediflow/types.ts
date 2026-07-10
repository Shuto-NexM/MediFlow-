export type AppointmentStatus =
  | "confirmed"
  | "checked_in"
  | "in_progress"
  | "waiting"
  | "completed"
  | "cancelled"
  | "no_show";

export type Priority = "high" | "medium" | "low";

export interface Appointment {
  id: string;
  date: string; // ISO date, YYYY-MM-DD
  time: string; // display e.g. "9:00"
  startHour: number; // decimal hour for calendar layout
  durationMinutes: number;
  patientId: string;
  patientName: string;
  providerId: string;
  providerName: string;
  type: string;
  status: AppointmentStatus;
  room: string;
  notes?: string;
}

export interface Patient {
  id: string;
  name: string;
  initials: string;
  dob: string;
  age: number;
  mrn: string;
  phone: string;
  email: string;
  address: string;
  emergencyContact: string;
  status: "active" | "inactive";
  noShowRisk: "low" | "moderate" | "high";
  assignedProviderId: string;
  assignedProviderName: string;
  lastVisit: string;
  nextAppointment: string | null;
  insurance: {
    provider: string;
    memberId: string;
    groupNumber: string;
    coverage: string;
    copay: string;
    expires: string;
  };
}

export interface Provider {
  id: string;
  name: string;
  initials: string;
  specialty: string;
  status: "available" | "fully_booked" | "in_session" | "off_today";
  workloadPct: number;
  workloadLabel: string;
  todayCount: number;
  leave: string;
}

export interface WaitlistEntry {
  id: string;
  patientName: string;
  service: string;
  priority: Priority;
  providerName: string;
  dates: string;
  aiNote: string;
}

export type NotificationTargetPage =
  | "calendar"
  | "waitlist"
  | "appointments"
  | "providers"
  | "patients"
  | "settings"
  | "reports";

export interface NotificationTarget {
  page: NotificationTargetPage;
  /** Entity id to focus on the destination page (waitlist entry, provider, patient, integration). */
  id?: string;
  /** Extra query params, e.g. { date: "tomorrow" } or { view: "provider" } or { section: "integrations" }. */
  params?: Record<string, string>;
}

export interface NotificationItem {
  id: string;
  group: "today" | "yesterday" | "week" | "older";
  title: string;
  text: string;
  time: string;
  unread: boolean;
  kind: "alert" | "waitlist" | "reminder" | "provider" | "patient" | "system";
  target?: NotificationTarget;
}

export interface IntegrationRecord {
  id: string;
  name: string;
  category: string;
  connected: boolean;
}

export interface InvoiceRecord {
  date: string;
  amount: string;
}

export interface PatientNote {
  date: string;
  provider: string;
  text: string;
}

export interface PatientHistoryEntry {
  date: string;
  provider: string;
  type: string;
  outcome: "completed" | "no_show";
}

export interface PatientDocument {
  name: string;
  meta: string;
}

export interface PatientTimelineEntry {
  type: string;
  date: string;
  text: string;
  colorKey: "appointment" | "labwork" | "medication" | "diagnosis" | "followup";
}

export interface PatientCommunication {
  channel: "SMS" | "Email" | "Call";
  text: string;
  date: string;
}

export interface PatientUpcoming {
  date: string;
  time: string;
  type: string;
  provider: string;
  status: string;
}

export interface PatientDetailContent {
  upcoming: PatientUpcoming[];
  notesPreview: PatientNote[];
  history: PatientHistoryEntry[];
  notesFull: PatientNote[];
  documents: PatientDocument[];
  timeline: PatientTimelineEntry[];
  communications: PatientCommunication[];
  aiSummary: string;
}
