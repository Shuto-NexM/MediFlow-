import type { Locale } from "@/lib/i18n/dictionaries";
import type { Appointment, AppointmentStatus } from "@/features/mediflow/types";
import { getPatients } from "./patients";
import { getProviders } from "./providers";

// Fictional demo "today" — Tuesday, July 9, 2026. Week runs Mon Jul 8 – Sun Jul 14;
// kept internally consistent across Dashboard/Appointments/Calendar since they all
// read from this one generator.
export const TODAY_ISO = "2026-07-09";
export const WEEK_START_ISO = "2026-07-08"; // Monday
export const WEEK_DAY_ISOS = [
  "2026-07-08",
  "2026-07-09",
  "2026-07-10",
  "2026-07-11",
  "2026-07-12",
  "2026-07-13",
  "2026-07-14",
];
export const TODAY_INDEX = 1; // Tuesday, 0-indexed Mon..Sun

const VISIT_TYPES = ["Follow-up", "Consult", "New Patient", "Annual Exam", "Cardiology", "Dermatology", "Procedure", "Telehealth Visit"];
const ROOMS = ["R1", "R2", "R3", "R4", "R5", "R6"];

const DAY_PROVIDER_LOAD: Record<string, Record<string, number>> = {
  "2026-07-08": { "prov-chen": 5, "prov-patel": 3, "prov-okafor": 4, "prov-torres": 2, "prov-suzuki": 3 },
  "2026-07-09": { "prov-chen": 8, "prov-patel": 5, "prov-okafor": 6, "prov-torres": 4, "prov-suzuki": 5, "prov-nakamura": 2, "prov-alvarez": 3, "prov-osei": 1 },
  "2026-07-10": { "prov-chen": 5, "prov-patel": 5, "prov-okafor": 4, "prov-suzuki": 4, "prov-alvarez": 2 },
  "2026-07-11": { "prov-chen": 4, "prov-patel": 6, "prov-okafor": 3, "prov-vasquez": 4, "prov-torres": 2 },
  "2026-07-12": { "prov-suzuki": 3, "prov-osei": 2, "prov-alvarez": 3, "prov-chen": 2 },
  "2026-07-13": { "prov-torres": 2, "prov-patel": 1 },
  "2026-07-14": {},
};

function timeLabel(hour: number): string {
  const h = Math.floor(hour);
  const m = Math.round((hour - h) * 60);
  const displayH = h > 12 ? h - 12 : h;
  return `${displayH}:${m.toString().padStart(2, "0")}`;
}

function statusForSlot(dateIso: string, startHour: number): AppointmentStatus {
  if (dateIso !== TODAY_ISO) return "confirmed";
  const now = 13; // demo "current time" — 1:00 PM Tuesday
  if (startHour > now + 0.5) return "confirmed";
  if (startHour > now - 0.5) return Math.round(startHour * 4) % 3 === 0 ? "in_progress" : "checked_in";
  const mod = Math.round(startHour * 4) % 11;
  if (mod === 0) return "no_show";
  if (mod === 3) return "cancelled";
  if (mod === 6) return "waiting";
  return "completed";
}

function buildAppointments(): Appointment[] {
  const patients = getPatients("en");
  const providers = getProviders("en");
  const list: Appointment[] = [];
  let patientCursor = 0;
  let globalIdx = 0;

  for (const dateIso of WEEK_DAY_ISOS) {
    const load = DAY_PROVIDER_LOAD[dateIso] ?? {};
    for (const [providerId, count] of Object.entries(load)) {
      const provider = providers.find((p) => p.id === providerId);
      if (!provider) continue;
      let hour = 8.5 + (globalIdx % 3) * 0.5;
      for (let i = 0; i < count; i++) {
        const patient = patients[patientCursor % patients.length];
        patientCursor += 1;
        const type = VISIT_TYPES[globalIdx % VISIT_TYPES.length];
        const room = ROOMS[globalIdx % ROOMS.length];
        const status = statusForSlot(dateIso, hour);
        list.push({
          id: `apt-${dateIso}-${providerId}-${i}`,
          date: dateIso,
          time: timeLabel(hour),
          startHour: hour,
          durationMinutes: type === "Procedure" ? 60 : type === "Telehealth Visit" ? 15 : type === "New Patient" ? 45 : 30,
          patientId: patient.id,
          patientName: patient.name,
          providerId: provider.id,
          providerName: provider.name,
          type,
          status,
          room,
        });
        hour += 0.75 + (globalIdx % 2) * 0.25;
        globalIdx += 1;
      }
    }
  }
  return list;
}

let CACHED: Appointment[] | null = null;
function baseAppointments(): Appointment[] {
  if (!CACHED) CACHED = buildAppointments();
  return CACHED;
}

export function getAppointments(): Appointment[] {
  return baseAppointments();
}

export function getTodayAppointments(): Appointment[] {
  return baseAppointments()
    .filter((a) => a.date === TODAY_ISO)
    .sort((a, b) => a.startHour - b.startHour);
}

export function getAppointmentsForDate(dateIso: string): Appointment[] {
  return baseAppointments()
    .filter((a) => a.date === dateIso)
    .sort((a, b) => a.startHour - b.startHour);
}

export function getAppointmentsForWeek(): Appointment[] {
  return baseAppointments().filter((a) => WEEK_DAY_ISOS.includes(a.date));
}

export function getAppointmentsForPatient(patientId: string): Appointment[] {
  return baseAppointments()
    .filter((a) => a.patientId === patientId)
    .sort((a, b) => a.startHour - b.startHour);
}

export function getAppointmentById(id: string): Appointment | undefined {
  return baseAppointments().find((a) => a.id === id);
}

export function computeDashboardStats(today: Appointment[]) {
  const checkedIn = today.filter((a) => ["checked_in", "in_progress", "completed", "waiting"].includes(a.status)).length;
  const cancelledOrNoShow = today.filter((a) => a.status === "cancelled" || a.status === "no_show").length;
  const noShow = today.filter((a) => a.status === "no_show").length;
  return {
    totalToday: today.length,
    checkedIn,
    cancelledOrNoShow,
    noShow,
    availableSlots: Math.max(2, 42 - today.length),
  };
}
