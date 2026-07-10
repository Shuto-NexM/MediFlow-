import {
  LayoutDashboard,
  CalendarClock,
  Calendar,
  Users,
  Stethoscope,
  ListOrdered,
  Sparkles,
  BarChart3,
  Bell,
  Settings,
  type LucideIcon,
} from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export interface NavItem {
  key: keyof Dictionary["nav"];
  href: string;
  icon: LucideIcon;
}

export const navItems: NavItem[] = [
  { key: "dashboard", href: "/dashboard", icon: LayoutDashboard },
  { key: "appointments", href: "/appointments", icon: CalendarClock },
  { key: "calendar", href: "/calendar", icon: Calendar },
  { key: "patients", href: "/patients", icon: Users },
  { key: "providers", href: "/providers", icon: Stethoscope },
  { key: "waitlist", href: "/waitlist", icon: ListOrdered },
  { key: "assistant", href: "/assistant", icon: Sparkles },
  { key: "reports", href: "/reports", icon: BarChart3 },
  { key: "notifications", href: "/notifications", icon: Bell },
  { key: "settings", href: "/settings", icon: Settings },
];
