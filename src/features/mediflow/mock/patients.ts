import type { Locale } from "@/lib/i18n/dictionaries";
import type { Patient, PatientDetailContent } from "@/features/mediflow/types";
import { getProviders } from "./providers";

interface PatientSeed {
  id: string;
  name: string;
  dob: string; // display date, en
  dobJa: string;
  age: number;
  mrn: string;
  phone: string;
  email: string;
  address: string;
  emergencyContact: string;
  status: Patient["status"];
  noShowRisk: Patient["noShowRisk"];
  providerId: string;
  lastVisit: string;
  lastVisitJa: string;
  nextAppointment: string | null;
  nextAppointmentJa: string | null;
  insuranceProvider: string;
  memberId: string;
  groupNumber: string;
  coverage: string;
  coverageJa: string;
  copay: string;
  expires: string;
  expiresJa: string;
}

function initialsOf(name: string): string {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const patientSeeds: PatientSeed[] = [
  { id: "pat-ross", name: "Amelia Ross", dob: "Mar 14, 1987", dobJa: "1987年3月14日", age: 39, mrn: "100482", phone: "(555) 210-8834", email: "amelia.ross@email.com", address: "214 Maple St, Unit 4", emergencyContact: "D. Ross · (555) 210-1145", status: "active", noShowRisk: "moderate", providerId: "prov-chen", lastVisit: "Jun 18, 2026", lastVisitJa: "2026年6月18日", nextAppointment: "Jul 22, 2026", nextAppointmentJa: "2026年7月22日", insuranceProvider: "BlueShield Horizon PPO", memberId: "BSH-88421093", groupNumber: "GRP-4471", coverage: "In-network · Active", coverageJa: "ネットワーク内 · 有効", copay: "$25 specialist visit", expires: "Dec 31, 2026", expiresJa: "2026年12月31日" },
  { id: "pat-diaz", name: "Marcus Diaz", dob: "Aug 2, 1979", dobJa: "1979年8月2日", age: 46, mrn: "100511", phone: "(555) 340-2291", email: "marcus.diaz@email.com", address: "88 Birchwood Ave", emergencyContact: "L. Diaz · (555) 340-2299", status: "active", noShowRisk: "low", providerId: "prov-patel", lastVisit: "Jul 9, 2026", lastVisitJa: "2026年7月9日", nextAppointment: null, nextAppointmentJa: null, insuranceProvider: "Aetna Choice POS", memberId: "AET-55201847", groupNumber: "GRP-1120", coverage: "In-network · Active", coverageJa: "ネットワーク内 · 有効", copay: "$30 specialist visit", expires: "Jan 31, 2027", expiresJa: "2027年1月31日" },
  { id: "pat-nair", name: "Priya Nair", dob: "Nov 22, 1994", dobJa: "1994年11月22日", age: 31, mrn: "100533", phone: "(555) 402-7710", email: "priya.nair@email.com", address: "1200 Sunset Ridge Rd", emergencyContact: "R. Nair · (555) 402-7712", status: "active", noShowRisk: "low", providerId: "prov-chen", lastVisit: "Jul 9, 2026", lastVisitJa: "2026年7月9日", nextAppointment: "Aug 6, 2026", nextAppointmentJa: "2026年8月6日", insuranceProvider: "Kaiser Permanente HMO", memberId: "KP-77102938", groupNumber: "GRP-9012", coverage: "In-network · Active", coverageJa: "ネットワーク内 · 有効", copay: "$20 primary visit", expires: "Mar 31, 2027", expiresJa: "2027年3月31日" },
  { id: "pat-bennett", name: "Oliver Bennett", dob: "Feb 5, 1966", dobJa: "1966年2月5日", age: 60, mrn: "100547", phone: "(555) 512-9902", email: "oliver.bennett@email.com", address: "45 Cobblestone Ln", emergencyContact: "M. Bennett · (555) 512-9910", status: "active", noShowRisk: "low", providerId: "prov-okafor", lastVisit: "Jul 9, 2026", lastVisitJa: "2026年7月9日", nextAppointment: "Oct 2, 2026", nextAppointmentJa: "2026年10月2日", insuranceProvider: "Medicare Advantage Plus", memberId: "MED-33920011", groupNumber: "GRP-0099", coverage: "In-network · Active", coverageJa: "ネットワーク内 · 有効", copay: "$15 primary visit", expires: "Dec 31, 2026", expiresJa: "2026年12月31日" },
  { id: "pat-lin", name: "Grace Lin", dob: "May 30, 2001", dobJa: "2001年5月30日", age: 25, mrn: "100561", phone: "(555) 621-4483", email: "grace.lin@email.com", address: "77 Harbor View Ct", emergencyContact: "T. Lin · (555) 621-4490", status: "active", noShowRisk: "moderate", providerId: "prov-patel", lastVisit: "Jun 30, 2026", lastVisitJa: "2026年6月30日", nextAppointment: "Jul 9, 2026", nextAppointmentJa: "2026年7月9日", insuranceProvider: "Cigna Open Access", memberId: "CIG-40218857", groupNumber: "GRP-2231", coverage: "In-network · Active", coverageJa: "ネットワーク内 · 有効", copay: "$25 specialist visit", expires: "Feb 28, 2027", expiresJa: "2027年2月28日" },
  { id: "pat-walsh", name: "Henry Walsh", dob: "Sep 11, 1958", dobJa: "1958年9月11日", age: 67, mrn: "100578", phone: "(555) 733-1120", email: "henry.walsh@email.com", address: "9 Lakeshore Dr", emergencyContact: "P. Walsh · (555) 733-1129", status: "active", noShowRisk: "low", providerId: "prov-okafor", lastVisit: "Jul 9, 2026", lastVisitJa: "2026年7月9日", nextAppointment: "Jan 12, 2027", nextAppointmentJa: "2027年1月12日", insuranceProvider: "Medicare Advantage Plus", memberId: "MED-88102234", groupNumber: "GRP-0099", coverage: "In-network · Active", coverageJa: "ネットワーク内 · 有効", copay: "$15 primary visit", expires: "Dec 31, 2026", expiresJa: "2026年12月31日" },
  { id: "pat-marin", name: "Sofia Marín", dob: "Jan 18, 1990", dobJa: "1990年1月18日", age: 36, mrn: "100592", phone: "(555) 845-6673", email: "sofia.marin@email.com", address: "310 Pinehollow Way", emergencyContact: "C. Marín · (555) 845-6680", status: "active", noShowRisk: "high", providerId: "prov-vasquez", lastVisit: "Jun 2, 2026", lastVisitJa: "2026年6月2日", nextAppointment: "Jul 16, 2026", nextAppointmentJa: "2026年7月16日", insuranceProvider: "UnitedHealth Choice Plus", memberId: "UHC-10394822", groupNumber: "GRP-5567", coverage: "In-network · Active", coverageJa: "ネットワーク内 · 有効", copay: "$30 specialist visit", expires: "Jun 30, 2027", expiresJa: "2027年6月30日" },
  { id: "pat-holt", name: "Derek Holt", dob: "Jul 27, 1983", dobJa: "1983年7月27日", age: 42, mrn: "100604", phone: "(555) 902-3345", email: "derek.holt@email.com", address: "58 Foxglove Terrace", emergencyContact: "A. Holt · (555) 902-3350", status: "active", noShowRisk: "low", providerId: "prov-torres", lastVisit: "May 20, 2026", lastVisitJa: "2026年5月20日", nextAppointment: "Jul 9, 2026", nextAppointmentJa: "2026年7月9日", insuranceProvider: "Aetna Choice POS", memberId: "AET-90218475", groupNumber: "GRP-1120", coverage: "In-network · Active", coverageJa: "ネットワーク内 · 有効", copay: "$30 specialist visit", expires: "Jan 31, 2027", expiresJa: "2027年1月31日" },
  { id: "pat-reeves", name: "Jonathan Reeves", dob: "Dec 3, 1971", dobJa: "1971年12月3日", age: 54, mrn: "100617", phone: "(555) 118-7742", email: "jonathan.reeves@email.com", address: "1440 Crestline Ave", emergencyContact: "S. Reeves · (555) 118-7750", status: "active", noShowRisk: "moderate", providerId: "prov-patel", lastVisit: "May 2, 2026", lastVisitJa: "2026年5月2日", nextAppointment: "Jul 10, 2026", nextAppointmentJa: "2026年7月10日", insuranceProvider: "BlueShield Horizon PPO", memberId: "BSH-20941185", groupNumber: "GRP-4471", coverage: "In-network · Active", coverageJa: "ネットワーク内 · 有効", copay: "$25 specialist visit", expires: "Dec 31, 2026", expiresJa: "2026年12月31日" },
  { id: "pat-solberg", name: "Ingrid Solberg", dob: "Apr 9, 1969", dobJa: "1969年4月9日", age: 57, mrn: "100629", phone: "(555) 226-9931", email: "ingrid.solberg@email.com", address: "62 Windermere Rd", emergencyContact: "N. Solberg · (555) 226-9938", status: "active", noShowRisk: "high", providerId: "prov-suzuki", lastVisit: "Apr 14, 2026", lastVisitJa: "2026年4月14日", nextAppointment: "Jul 9, 2026", nextAppointmentJa: "2026年7月9日", insuranceProvider: "Cigna Open Access", memberId: "CIG-77102384", groupNumber: "GRP-2231", coverage: "In-network · Active", coverageJa: "ネットワーク内 · 有効", copay: "$25 specialist visit", expires: "Sep 30, 2026", expiresJa: "2026年9月30日" },
  { id: "pat-mendes", name: "Carlos Mendes", dob: "Jun 16, 1988", dobJa: "1988年6月16日", age: 38, mrn: "100641", phone: "(555) 384-5567", email: "carlos.mendes@email.com", address: "27 Stonebridge Loop", emergencyContact: "F. Mendes · (555) 384-5570", status: "active", noShowRisk: "low", providerId: "prov-nakamura", lastVisit: "Mar 28, 2026", lastVisitJa: "2026年3月28日", nextAppointment: null, nextAppointmentJa: null, insuranceProvider: "Kaiser Permanente HMO", memberId: "KP-33481022", groupNumber: "GRP-9012", coverage: "In-network · Active", coverageJa: "ネットワーク内 · 有効", copay: "$20 primary visit", expires: "Mar 31, 2027", expiresJa: "2027年3月31日" },
  { id: "pat-tanaka", name: "Mei Tanaka", dob: "Oct 8, 1996", dobJa: "1996年10月8日", age: 29, mrn: "100655", phone: "(555) 471-8820", email: "mei.tanaka@email.com", address: "819 Redwood Ct", emergencyContact: "K. Tanaka · (555) 471-8825", status: "active", noShowRisk: "moderate", providerId: "prov-chen", lastVisit: "Jun 5, 2026", lastVisitJa: "2026年6月5日", nextAppointment: "Jul 9, 2026", nextAppointmentJa: "2026年7月9日", insuranceProvider: "Aetna Choice POS", memberId: "AET-60127734", groupNumber: "GRP-1120", coverage: "In-network · Active", coverageJa: "ネットワーク内 · 有効", copay: "$30 specialist visit", expires: "Jan 31, 2027", expiresJa: "2027年1月31日" },
  { id: "pat-osei", name: "Amara Osei", dob: "Feb 20, 1992", dobJa: "1992年2月20日", age: 34, mrn: "100668", phone: "(555) 592-1103", email: "amara.osei@email.com", address: "12 Thistledown Way", emergencyContact: "J. Osei · (555) 592-1110", status: "active", noShowRisk: "low", providerId: "prov-alvarez", lastVisit: "Jun 22, 2026", lastVisitJa: "2026年6月22日", nextAppointment: "Aug 20, 2026", nextAppointmentJa: "2026年8月20日", insuranceProvider: "UnitedHealth Choice Plus", memberId: "UHC-71029384", groupNumber: "GRP-5567", coverage: "In-network · Active", coverageJa: "ネットワーク内 · 有効", copay: "$30 specialist visit", expires: "Jun 30, 2027", expiresJa: "2027年6月30日" },
  { id: "pat-kowalski", name: "Nina Kowalski", dob: "Aug 30, 1985", dobJa: "1985年8月30日", age: 40, mrn: "100672", phone: "(555) 683-2247", email: "nina.kowalski@email.com", address: "504 Ashgrove Blvd", emergencyContact: "P. Kowalski · (555) 683-2250", status: "inactive", noShowRisk: "low", providerId: "prov-torres", lastVisit: "Jan 9, 2026", lastVisitJa: "2026年1月9日", nextAppointment: null, nextAppointmentJa: null, insuranceProvider: "Cigna Open Access", memberId: "CIG-90218475", groupNumber: "GRP-2231", coverage: "Out-of-network", coverageJa: "ネットワーク外", copay: "$45 specialist visit", expires: "Dec 31, 2025", expiresJa: "2025年12月31日" },
  { id: "pat-ferreira", name: "Lucas Ferreira", dob: "Dec 14, 1975", dobJa: "1975年12月14日", age: 50, mrn: "100685", phone: "(555) 715-3392", email: "lucas.ferreira@email.com", address: "233 Millbrook St", emergencyContact: "V. Ferreira · (555) 715-3400", status: "active", noShowRisk: "low", providerId: "prov-osei", lastVisit: "Jun 28, 2026", lastVisitJa: "2026年6月28日", nextAppointment: "Sep 15, 2026", nextAppointmentJa: "2026年9月15日", insuranceProvider: "BlueShield Horizon PPO", memberId: "BSH-51029384", groupNumber: "GRP-4471", coverage: "In-network · Active", coverageJa: "ネットワーク内 · 有効", copay: "$25 specialist visit", expires: "Dec 31, 2026", expiresJa: "2026年12月31日" },
  { id: "pat-schmidt", name: "Freya Schmidt", dob: "Mar 3, 1999", dobJa: "1999年3月3日", age: 27, mrn: "100691", phone: "(555) 826-4470", email: "freya.schmidt@email.com", address: "76 Wrenfield Ave", emergencyContact: "O. Schmidt · (555) 826-4478", status: "active", noShowRisk: "moderate", providerId: "prov-nakamura", lastVisit: "May 15, 2026", lastVisitJa: "2026年5月15日", nextAppointment: "Jul 30, 2026", nextAppointmentJa: "2026年7月30日", insuranceProvider: "Kaiser Permanente HMO", memberId: "KP-20194857", groupNumber: "GRP-9012", coverage: "In-network · Active", coverageJa: "ネットワーク内 · 有効", copay: "$20 primary visit", expires: "Mar 31, 2027", expiresJa: "2027年3月31日" },
  { id: "pat-delacruz", name: "Isabela De La Cruz", dob: "Jul 7, 1980", dobJa: "1980年7月7日", age: 45, mrn: "100703", phone: "(555) 937-5581", email: "isabela.delacruz@email.com", address: "18 Chapelgate Rd", emergencyContact: "R. De La Cruz · (555) 937-5590", status: "active", noShowRisk: "low", providerId: "prov-alvarez", lastVisit: "Jun 10, 2026", lastVisitJa: "2026年6月10日", nextAppointment: "Sep 2, 2026", nextAppointmentJa: "2026年9月2日", insuranceProvider: "Aetna Choice POS", memberId: "AET-30947261", groupNumber: "GRP-1120", coverage: "In-network · Active", coverageJa: "ネットワーク内 · 有効", copay: "$30 specialist visit", expires: "Jan 31, 2027", expiresJa: "2027年1月31日" },
  { id: "pat-johansson", name: "Elias Johansson", dob: "Nov 1, 1963", dobJa: "1963年11月1日", age: 62, mrn: "100714", phone: "(555) 048-6692", email: "elias.johansson@email.com", address: "901 Kestrel Cir", emergencyContact: "H. Johansson · (555) 048-6699", status: "inactive", noShowRisk: "low", providerId: "prov-chen", lastVisit: "Sep 3, 2025", lastVisitJa: "2025年9月3日", nextAppointment: null, nextAppointmentJa: null, insuranceProvider: "Medicare Advantage Plus", memberId: "MED-59102837", groupNumber: "GRP-0099", coverage: "In-network · Active", coverageJa: "ネットワーク内 · 有効", copay: "$15 primary visit", expires: "Dec 31, 2026", expiresJa: "2026年12月31日" },
  { id: "pat-hassan", name: "Layla Hassan", dob: "May 25, 2003", dobJa: "2003年5月25日", age: 23, mrn: "100726", phone: "(555) 159-7703", email: "layla.hassan@email.com", address: "44 Brookmere Ln", emergencyContact: "Y. Hassan · (555) 159-7710", status: "active", noShowRisk: "low", providerId: "prov-okafor", lastVisit: "Jul 1, 2026", lastVisitJa: "2026年7月1日", nextAppointment: "Aug 12, 2026", nextAppointmentJa: "2026年8月12日", insuranceProvider: "UnitedHealth Choice Plus", memberId: "UHC-48213957", groupNumber: "GRP-5567", coverage: "In-network · Active", coverageJa: "ネットワーク内 · 有効", copay: "$20 primary visit", expires: "Jun 30, 2027", expiresJa: "2027年6月30日" },
  { id: "pat-park", name: "Joon Park", dob: "Jan 29, 1991", dobJa: "1991年1月29日", age: 35, mrn: "100738", phone: "(555) 260-8814", email: "joon.park@email.com", address: "5 Millrace Ct", emergencyContact: "S. Park · (555) 260-8820", status: "active", noShowRisk: "moderate", providerId: "prov-torres", lastVisit: "Jun 15, 2026", lastVisitJa: "2026年6月15日", nextAppointment: "Jul 18, 2026", nextAppointmentJa: "2026年7月18日", insuranceProvider: "Cigna Open Access", memberId: "CIG-13947285", groupNumber: "GRP-2231", coverage: "In-network · Active", coverageJa: "ネットワーク内 · 有効", copay: "$30 specialist visit", expires: "Feb 28, 2027", expiresJa: "2027年2月28日" },
  { id: "pat-brennan", name: "Cara Brennan", dob: "Sep 19, 1970", dobJa: "1970年9月19日", age: 55, mrn: "100742", phone: "(555) 371-9925", email: "cara.brennan@email.com", address: "670 Dovetail Dr", emergencyContact: "M. Brennan · (555) 371-9930", status: "active", noShowRisk: "low", providerId: "prov-alvarez", lastVisit: "May 28, 2026", lastVisitJa: "2026年5月28日", nextAppointment: "Aug 28, 2026", nextAppointmentJa: "2026年8月28日", insuranceProvider: "BlueShield Horizon PPO", memberId: "BSH-71029384", groupNumber: "GRP-4471", coverage: "In-network · Active", coverageJa: "ネットワーク内 · 有効", copay: "$25 specialist visit", expires: "Dec 31, 2026", expiresJa: "2026年12月31日" },
  { id: "pat-vance", name: "Ethan Vance", dob: "Apr 4, 1957", dobJa: "1957年4月4日", age: 69, mrn: "100756", phone: "(555) 482-0037", email: "ethan.vance@email.com", address: "29 Silverleaf Way", emergencyContact: "B. Vance · (555) 482-0042", status: "active", noShowRisk: "high", providerId: "prov-osei", lastVisit: "Apr 30, 2026", lastVisitJa: "2026年4月30日", nextAppointment: "Jul 14, 2026", nextAppointmentJa: "2026年7月14日", insuranceProvider: "Medicare Advantage Plus", memberId: "MED-10473829", groupNumber: "GRP-0099", coverage: "In-network · Active", coverageJa: "ネットワーク内 · 有効", copay: "$15 primary visit", expires: "Dec 31, 2026", expiresJa: "2026年12月31日" },
  { id: "pat-adeyemi", name: "Funmilayo Adeyemi", dob: "Jun 12, 1998", dobJa: "1998年6月12日", age: 28, mrn: "100761", phone: "(555) 593-1148", email: "funmilayo.adeyemi@email.com", address: "83 Larkspur Ave", emergencyContact: "T. Adeyemi · (555) 593-1150", status: "active", noShowRisk: "low", providerId: "prov-suzuki", lastVisit: "Jun 25, 2026", lastVisitJa: "2026年6月25日", nextAppointment: "Aug 5, 2026", nextAppointmentJa: "2026年8月5日", insuranceProvider: "Kaiser Permanente HMO", memberId: "KP-59102384", groupNumber: "GRP-9012", coverage: "In-network · Active", coverageJa: "ネットワーク内 · 有効", copay: "$20 primary visit", expires: "Mar 31, 2027", expiresJa: "2027年3月31日" },
];

function toPatient(seed: PatientSeed, locale: Locale): Patient {
  const t = locale === "ja";
  const provider = getProviders(locale).find((p) => p.id === seed.providerId);
  return {
    id: seed.id,
    name: seed.name,
    initials: initialsOf(seed.name),
    dob: t ? seed.dobJa : seed.dob,
    age: seed.age,
    mrn: seed.mrn,
    phone: seed.phone,
    email: seed.email,
    address: seed.address,
    emergencyContact: seed.emergencyContact,
    status: seed.status,
    noShowRisk: seed.noShowRisk,
    assignedProviderId: seed.providerId,
    assignedProviderName: provider?.name ?? "",
    lastVisit: t ? seed.lastVisitJa : seed.lastVisit,
    nextAppointment: t ? seed.nextAppointmentJa : seed.nextAppointment,
    insurance: {
      provider: seed.insuranceProvider,
      memberId: seed.memberId,
      groupNumber: seed.groupNumber,
      coverage: t ? seed.coverageJa : seed.coverage,
      copay: seed.copay,
      expires: t ? seed.expiresJa : seed.expires,
    },
  };
}

export function getPatients(locale: Locale): Patient[] {
  return patientSeeds.map((s) => toPatient(s, locale));
}

export function getPatientById(locale: Locale, id: string): Patient | undefined {
  return getPatients(locale).find((p) => p.id === id);
}

const historyTemplates = {
  en: [
    (provider: string) => `Follow-up visit completed with ${provider} — vitals stable, care plan unchanged.`,
    (provider: string) => `Annual exam completed with ${provider}. Labs within normal range.`,
    (provider: string) => `Consult with ${provider} — discussed symptoms, ordered follow-up labs.`,
    (provider: string) => `Telehealth visit with ${provider} — reviewed medication adherence, no changes needed.`,
    (provider: string) => `Sick visit with ${provider} for seasonal symptoms — advised rest and fluids, no medication prescribed.`,
    (provider: string) => `Post-procedure check-in with ${provider} — healing as expected, cleared for normal activity.`,
    (provider: string) => `Screening visit with ${provider} — routine bloodwork ordered, results pending.`,
    (provider: string) => `Follow-up with ${provider} to review recent imaging — findings unremarkable.`,
    (provider: string) => `Wellness check with ${provider} — updated vaccination record, no other concerns noted.`,
  ],
  ja: [
    (provider: string) => `${provider}によるフォローアップ診察が完了。バイタルは安定しており、治療方針に変更はありません。`,
    (provider: string) => `${provider}による年次健診が完了。検査結果はすべて正常範囲内でした。`,
    (provider: string) => `${provider}による相談診察。症状について確認し、追加検査をオーダーしました。`,
    (provider: string) => `${provider}によるオンライン診察 — 服薬状況を確認、変更なし。`,
    (provider: string) => `${provider}による季節性の体調不良の診察 — 安静と水分補給を指示、投薬なし。`,
    (provider: string) => `${provider}による処置後の経過確認 — 順調に回復しており、通常活動を許可。`,
    (provider: string) => `${provider}によるスクリーニング診察 — 定期採血をオーダー、結果待ち。`,
    (provider: string) => `${provider}による画像診断結果の確認診察 — 所見に異常なし。`,
    (provider: string) => `${provider}による健康チェック — 予防接種記録を更新、他に懸念事項なし。`,
  ],
};

const noteTemplates = {
  en: [
    (provider: string) => `Patient reviewed by ${provider}. No acute concerns, continuing current treatment plan.`,
    (provider: string) => `${provider} noted steady improvement since last visit. Advised routine follow-up.`,
    (provider: string) => `Discussed lifestyle recommendations with ${provider}. Patient reports adherence to plan.`,
    (provider: string) => `${provider} adjusted care plan slightly based on reported symptoms. Re-check in 6 weeks.`,
    (provider: string) => `Patient reports feeling well overall. ${provider} recommended continuing current regimen.`,
    (provider: string) => `${provider} reviewed recent lab work with patient — values trending in the right direction.`,
    (provider: string) => `Brief check-in with ${provider}; no new symptoms reported since last visit.`,
    (provider: string) => `${provider} answered patient questions about upcoming procedure and next steps.`,
    (provider: string) => `Patient and ${provider} discussed preventive care schedule for the coming year.`,
  ],
  ja: [
    (provider: string) => `${provider}が診察。急を要する所見はなく、現在の治療方針を継続します。`,
    (provider: string) => `${provider}は前回来院時より着実な改善が見られると記録。定期フォローアップを推奨。`,
    (provider: string) => `${provider}と生活習慣に関するアドバイスについて相談。患者は方針を遵守していると報告。`,
    (provider: string) => `報告された症状に基づき${provider}が治療方針を若干調整。6週間後に再確認予定。`,
    (provider: string) => `患者は全体的に体調良好と報告。${provider}は現行の治療計画の継続を推奨。`,
    (provider: string) => `${provider}が最近の検査結果を患者と確認 — 数値は良好な方向に推移しています。`,
    (provider: string) => `${provider}との短い診察 — 前回来院以降、新たな症状の報告はなし。`,
    (provider: string) => `${provider}が今後の処置と次のステップについて患者の質問に回答。`,
    (provider: string) => `患者と${provider}が来年の予防ケアスケジュールについて相談。`,
  ],
};

const communicationTemplates = {
  en: [
    { channel: "SMS" as const, text: (date: string) => `Appointment reminder sent for ${date}.` },
    { channel: "Email" as const, text: () => `Visit summary and care instructions sent after last appointment.` },
    { channel: "Call" as const, text: () => `Confirmed appointment time with patient by phone.` },
  ],
  ja: [
    { channel: "SMS" as const, text: (date: string) => `${date}の予約リマインダーを送信しました。` },
    { channel: "Email" as const, text: () => `前回の診察後、来院サマリーとケア指示を送信しました。` },
    { channel: "Call" as const, text: () => `電話で患者に予約時間を確認しました。` },
  ],
};

const documentTemplates = {
  en: [
    "Lab Results — Panel.pdf",
    "Referral Letter.pdf",
    "Insurance Card (Front & Back).jpg",
    "Signed Consent Form.pdf",
  ],
  ja: [
    "検査結果 — パネル.pdf",
    "紹介状.pdf",
    "保険証（表・裏）.jpg",
    "同意書（署名済み）.pdf",
  ],
};

const ameliaAiSummary: Record<Locale, string> = {
  en: "Amelia has a consistent follow-up pattern for hypertension management. Last two visits noted improved blood pressure readings. One missed appointment in the past 6 months — recommend a reminder call 48 hours ahead.",
  ja: "Ameliaさんは高血圧管理のため定期的にフォローアップを受けています。直近2回の来院で血圧値の改善が確認されました。過去6か月で1回の無断キャンセルがあり、48時間前のリマインダー電話を推奨します。",
};

function genericAiSummary(locale: Locale, patient: Patient): string {
  if (locale === "ja") {
    return `${patient.assignedProviderName}のもとで安定した通院パターンを維持しています。無断キャンセルリスクは${
      patient.noShowRisk === "high" ? "高く" : patient.noShowRisk === "moderate" ? "中程度で" : "低く"
    }、次回来院前のリマインダー配信が推奨されます。`;
  }
  return `Maintains a steady visit pattern with ${patient.assignedProviderName}. No-show risk is ${patient.noShowRisk} — a pre-visit reminder is recommended ahead of the next appointment.`;
}

export function getPatientDetail(locale: Locale, id: string): PatientDetailContent | undefined {
  const patient = getPatientById(locale, id);
  if (!patient) return undefined;
  const idx = patientSeeds.findIndex((s) => s.id === id);
  const provider = patient.assignedProviderName;
  const hist = locale === "ja" ? historyTemplates.ja : historyTemplates.en;
  const notes = locale === "ja" ? noteTemplates.ja : noteTemplates.en;
  const comms = locale === "ja" ? communicationTemplates.ja : communicationTemplates.en;
  const docs = locale === "ja" ? documentTemplates.ja : documentTemplates.en;

  if (id === "pat-ross") {
    return {
      upcoming: [
        { date: patient.lastVisit, time: "10:00 AM", type: "Follow-up", provider, status: "Confirmed" },
        { date: locale === "ja" ? "2026年9月3日" : "Sep 3, 2026", time: "2:30 PM", type: "Annual Exam", provider, status: "Scheduled" },
      ],
      notesPreview: [
        { date: locale === "ja" ? "2026年6月18日" : "Jun 18, 2026", provider, text: locale === "ja" ? "血圧128/82、前回より改善。現行の薬を継続。" : "Blood pressure 128/82, improved from last visit. Continuing current medication." },
        { date: locale === "ja" ? "2026年3月4日" : "Mar 4, 2026", provider, text: locale === "ja" ? "朝の軽いめまいを訴え。水分補給を勧め、3か月後に再診。" : "Patient reports mild dizziness in mornings. Advised hydration and follow-up in 3 months." },
      ],
      history: [
        { date: locale === "ja" ? "2026年6月18日" : "Jun 18, 2026", provider, type: "Follow-up", outcome: "completed" },
        { date: locale === "ja" ? "2026年3月4日" : "Mar 4, 2026", provider, type: "Follow-up", outcome: "completed" },
        { date: locale === "ja" ? "2026年1月14日" : "Jan 14, 2026", provider, type: "Annual Exam", outcome: "completed" },
        { date: locale === "ja" ? "2025年10月2日" : "Oct 2, 2025", provider: "Dr. Amit Patel", type: "Consult", outcome: "no_show" },
        { date: locale === "ja" ? "2025年7月19日" : "Jul 19, 2025", provider, type: "Follow-up", outcome: "completed" },
      ],
      notesFull: [
        { date: locale === "ja" ? "2026年6月18日" : "Jun 18, 2026", provider, text: locale === "ja" ? "血圧128/82、前回より改善。減塩食を継続中。リシノプリル10mgを継続。12週間後に再診。" : "Blood pressure 128/82, improved from last visit. Patient adhering to sodium-reduced diet. Continuing lisinopril 10mg. Follow-up in 12 weeks." },
        { date: locale === "ja" ? "2026年3月4日" : "Mar 4, 2026", provider, text: locale === "ja" ? "朝の軽いめまいを訴え、朝食後に治まるとのこと。水分補給の増加と週2回の自宅血圧測定を勧めた。" : "Patient reports mild dizziness in mornings, resolves after breakfast. Advised increased hydration and to monitor blood pressure at home twice weekly." },
        { date: locale === "ja" ? "2026年1月14日" : "Jan 14, 2026", provider, text: locale === "ja" ? "年次健診は特記事項なし。検査値は正常範囲内。来年の予防検診スケジュールについて相談した。" : "Annual exam unremarkable. Labs within normal range. Discussed preventive screening schedule for the coming year." },
      ],
      documents: [
        { name: locale === "ja" ? "検査結果 — 脂質パネル.pdf" : "Lab Results — Lipid Panel.pdf", meta: locale === "ja" ? "2026年6月18日アップロード · 220 KB" : "Uploaded Jun 18, 2026 · 220 KB" },
        { name: locale === "ja" ? "紹介状 — 循環器科.pdf" : "Referral Letter — Cardiology.pdf", meta: locale === "ja" ? "2026年3月5日アップロード · 84 KB" : "Uploaded Mar 5, 2026 · 84 KB" },
        { name: locale === "ja" ? "保険証（表・裏）.jpg" : "Insurance Card (Front & Back).jpg", meta: locale === "ja" ? "2026年1月14日アップロード · 1.2 MB" : "Uploaded Jan 14, 2026 · 1.2 MB" },
        { name: locale === "ja" ? "同意書（署名済み）.pdf" : "Signed Consent Form.pdf", meta: locale === "ja" ? "2026年1月14日アップロード · 96 KB" : "Uploaded Jan 14, 2026 · 96 KB" },
      ],
      timeline: [
        { type: locale === "ja" ? "予約" : "Appointment", date: locale === "ja" ? "2026年6月18日" : "Jun 18, 2026", text: locale === "ja" ? `${provider}によるフォローアップ診察完了 — 血圧が128/82に改善。` : `Follow-up visit completed with ${provider} — blood pressure improved to 128/82.`, colorKey: "appointment" },
        { type: locale === "ja" ? "検査" : "Lab Work", date: locale === "ja" ? "2026年6月10日" : "Jun 10, 2026", text: locale === "ja" ? `脂質パネル採血 — 結果は正常範囲内、${provider}が確認。` : `Lipid panel drawn — results within normal range, reviewed by ${provider}.`, colorKey: "labwork" },
        { type: locale === "ja" ? "投薬" : "Medication", date: locale === "ja" ? "2026年3月12日" : "Mar 12, 2026", text: locale === "ja" ? "リシノプリル10mgの用量を確認、90日分のリフィルを承認。" : "Lisinopril 10mg dosage confirmed, refill authorized for 90 days.", colorKey: "medication" },
        { type: locale === "ja" ? "フォローアップ" : "Follow-up", date: locale === "ja" ? "2026年3月12日" : "Mar 12, 2026", text: locale === "ja" ? "次回予約のリマインダーSMSを送信。" : "Reminder SMS sent for upcoming appointment.", colorKey: "followup" },
        { type: locale === "ja" ? "予約" : "Appointment", date: locale === "ja" ? "2026年3月4日" : "Mar 4, 2026", text: locale === "ja" ? `${provider}によるフォローアップ診察完了 — 朝の軽いめまいを報告。` : `Follow-up visit completed with ${provider} — reported mild morning dizziness.`, colorKey: "appointment" },
        { type: locale === "ja" ? "診断" : "Diagnosis", date: locale === "ja" ? "2026年1月14日" : "Jan 14, 2026", text: locale === "ja" ? "年次健診の結果、本態性高血圧症（I10）を確認。" : "Essential hypertension (I10) confirmed following annual exam.", colorKey: "diagnosis" },
        { type: locale === "ja" ? "検査" : "Lab Work", date: locale === "ja" ? "2026年1月14日" : "Jan 14, 2026", text: locale === "ja" ? "年次健診の検査をオーダー — 血算、代謝パネル、脂質パネル。" : "Annual exam labs ordered — CBC, metabolic panel, lipid panel.", colorKey: "labwork" },
        { type: locale === "ja" ? "予約" : "Appointment", date: locale === "ja" ? "2026年1月14日" : "Jan 14, 2026", text: locale === "ja" ? `${provider}による年次健診が完了。` : `Annual exam completed with ${provider}.`, colorKey: "appointment" },
        { type: locale === "ja" ? "予約" : "Appointment", date: locale === "ja" ? "2025年10月2日" : "Oct 2, 2025", text: locale === "ja" ? "Dr. Amit Patelとの相談予約を欠席 — 無断キャンセルとして記録。" : "Missed consult appointment with Dr. Amit Patel — marked as no-show.", colorKey: "appointment" },
      ],
      communications: [
        { channel: "SMS", text: locale === "ja" ? "2026年7月22日 10:00の予約リマインダーを送信しました。" : "Appointment reminder sent for Jul 22, 10:00 AM.", date: locale === "ja" ? "2026年7月20日" : "Jul 20, 2026" },
        { channel: "Email", text: locale === "ja" ? "6月18日の診察後、来院サマリーとケア指示を送信しました。" : "Visit summary and care instructions sent after Jun 18 appointment.", date: locale === "ja" ? "2026年6月18日" : "Jun 18, 2026" },
        { channel: "Call", text: locale === "ja" ? "電話で患者に予約時間の変更を確認しました。" : "Confirmed appointment time change with patient by phone.", date: locale === "ja" ? "2026年3月3日" : "Mar 3, 2026" },
        { channel: "SMS", text: locale === "ja" ? "無断キャンセル後のフォローアップメッセージを送信、患者は再予約しました。" : "No-show follow-up message sent, patient rescheduled.", date: locale === "ja" ? "2025年10月3日" : "Oct 3, 2025" },
      ],
      aiSummary: ameliaAiSummary[locale],
    };
  }

  const p1 = hist[idx % hist.length](provider);
  const p2 = hist[(idx * 5 + 3) % hist.length](provider);
  const n1 = notes[(idx * 3 + 1) % notes.length](provider);
  const n2 = notes[(idx * 7 + 4) % notes.length](provider);
  const upcomingType = ["Follow-up", "Annual Exam", "Consult"][idx % 3];

  return {
    upcoming: patient.nextAppointment
      ? [{ date: patient.nextAppointment, time: "10:00 AM", type: upcomingType, provider, status: "Confirmed" }]
      : [],
    notesPreview: [
      { date: patient.lastVisit, provider, text: n1 },
    ],
    history: [
      { date: patient.lastVisit, provider, type: upcomingType, outcome: patient.noShowRisk === "high" && idx % 4 === 0 ? "no_show" : "completed" },
      { date: patient.lastVisit, provider, type: "Follow-up", outcome: "completed" },
    ],
    notesFull: [
      { date: patient.lastVisit, provider, text: n1 },
      { date: patient.lastVisit, provider, text: n2 },
    ],
    documents: [
      { name: docs[idx % docs.length], meta: locale === "ja" ? `${patient.lastVisit}アップロード · ${80 + idx * 7} KB` : `Uploaded ${patient.lastVisit} · ${80 + idx * 7} KB` },
      { name: docs[(idx + 1) % docs.length], meta: locale === "ja" ? `${patient.lastVisit}アップロード · ${120 + idx * 5} KB` : `Uploaded ${patient.lastVisit} · ${120 + idx * 5} KB` },
    ],
    timeline: [
      { type: locale === "ja" ? "予約" : "Appointment", date: patient.lastVisit, text: p1, colorKey: "appointment" },
      { type: locale === "ja" ? "診療メモ" : "Note", date: patient.lastVisit, text: p2, colorKey: "followup" },
    ],
    communications: [
      { channel: comms[idx % comms.length].channel, text: comms[idx % comms.length].text(patient.nextAppointment ?? patient.lastVisit), date: patient.lastVisit },
    ],
    aiSummary: genericAiSummary(locale, patient),
  };
}
