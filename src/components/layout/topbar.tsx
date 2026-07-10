"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useTheme } from "next-themes";
import {
  Search,
  Bell,
  Menu,
  Moon,
  Sun,
  AlertTriangle,
  ListOrdered,
  Stethoscope,
  Users,
  Clock,
  Info,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { navItems } from "@/features/mediflow/nav-items";
import { BrandLogo } from "@/features/mediflow/components/brand-logo";
import { CommandMenu } from "./command-menu";
import { LanguageSwitcher } from "./language-switcher";
import { cn } from "@/lib/utils";
import { useLocale, localizedHref, format } from "@/lib/i18n/locale-context";
import { useMediflowStore } from "@/features/mediflow/mediflow-store";
import { getNotifications } from "@/features/mediflow/mock/notifications";
import { navigateToNotification } from "@/features/mediflow/lib/notification-nav";
import type { NotificationItem } from "@/features/mediflow/types";

const notificationIconMeta: Record<NotificationItem["kind"], { icon: typeof AlertTriangle; color: string }> = {
  alert: { icon: AlertTriangle, color: "text-destructive" },
  waitlist: { icon: ListOrdered, color: "text-info" },
  reminder: { icon: Clock, color: "text-primary" },
  provider: { icon: Stethoscope, color: "text-warning" },
  patient: { icon: Users, color: "text-success" },
  system: { icon: Info, color: "text-muted-foreground" },
};

export function Topbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const { locale, t } = useLocale();
  const { readNotificationIds, markNotificationRead } = useMediflowStore();
  const [searchOpen, setSearchOpen] = useState(false);

  const notifications = getNotifications(locale);
  const unreadCount = notifications.filter((n) => n.unread && !readNotificationIds[n.id]).length;

  const currentNavItem = navItems.find((n) => {
    const href = localizedHref(locale, n.href);
    return pathname === href || pathname.startsWith(href + "/");
  });
  const title = currentNavItem ? t.nav[currentNavItem.key] : "MediFlow";

  function handleNotificationClick(n: NotificationItem) {
    markNotificationRead(n.id);
    navigateToNotification(n, router, locale, t);
  }

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur supports-backdrop-filter:bg-background/60 sm:px-6">
      <Sheet>
        <SheetTrigger
          render={
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="size-5" />
            </Button>
          }
        />
        <SheetContent side="left" className="w-[240px] p-0">
          <SheetTitle className="sr-only">{t.common.navigationLabel}</SheetTitle>
          <div className="flex h-14 items-center border-b border-border px-4">
            <BrandLogo />
          </div>
          <nav className="space-y-1 p-3">
            {navItems.map((item) => {
              const href = localizedHref(locale, item.href);
              const active = pathname === href || pathname.startsWith(href + "/");
              return (
                <Link
                  key={item.href}
                  href={href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium",
                    active
                      ? "bg-accent text-accent-foreground"
                      : "text-foreground/70 hover:bg-accent/60"
                  )}
                >
                  <item.icon className="size-[18px]" />
                  {t.nav[item.key]}
                </Link>
              );
            })}
          </nav>
        </SheetContent>
      </Sheet>

      <h1 className="hidden text-sm font-semibold sm:block">{title}</h1>

      <button
        onClick={() => setSearchOpen(true)}
        className="ml-2 flex h-9 max-w-sm flex-1 items-center gap-2 rounded-lg border border-border bg-muted/40 px-3 text-sm text-muted-foreground outline-none transition-colors hover:bg-muted/70 focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <Search className="size-4" />
        <span className="hidden sm:inline">{t.common.searchPlaceholder}</span>
        <span className="ml-auto hidden items-center gap-0.5 rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] sm:flex">
          ⌘K
        </span>
      </button>

      <div className="ml-auto flex items-center gap-1.5">
        <Tooltip>
          <TooltipTrigger
            render={
              <span
                className="hidden items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold md:flex"
                style={{ background: "var(--mf-priority-medium-bg)", color: "var(--mf-priority-medium-fg)" }}
              >
                <span className="size-1.5 rounded-full" style={{ background: "var(--mf-priority-medium-fg)" }} />
                {t.demo.badge}
              </span>
            }
          />
          <TooltipContent side="bottom">{t.demo.badgeDetail}</TooltipContent>
        </Tooltip>

        <LanguageSwitcher className="hidden sm:flex" />

        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              >
                <Sun className="size-[18px] scale-100 dark:scale-0" />
                <Moon className="absolute size-[18px] scale-0 dark:scale-100" />
              </Button>
            }
          />
          <TooltipContent side="bottom">{t.common.toggleTheme}</TooltipContent>
        </Tooltip>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="ghost" size="icon" className="relative" aria-label={t.common.notificationsLabel}>
                <Bell className="size-[18px]" />
                {unreadCount > 0 && (
                  <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-destructive ring-2 ring-background" />
                )}
              </Button>
            }
          />
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="flex items-center justify-between">
                {t.nav.notifications}
                {unreadCount > 0 && (
                  <Badge variant="secondary" className="text-[10px]">
                    {format(t.notifications.unreadCount, { n: unreadCount })}
                  </Badge>
                )}
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {notifications.length === 0 && (
                <p className="px-2 py-3 text-center text-xs text-muted-foreground">
                  {t.notifications.panelEmpty}
                </p>
              )}
              {notifications.slice(0, 6).map((n) => {
                const IconMeta = notificationIconMeta[n.kind];
                const isRead = !n.unread || !!readNotificationIds[n.id];
                return (
                  <DropdownMenuItem
                    key={n.id}
                    className="items-start gap-2.5 py-2.5"
                    onClick={() => handleNotificationClick(n)}
                  >
                    <IconMeta.icon className={cn("mt-0.5 size-4 shrink-0", IconMeta.color)} />
                    <div className="min-w-0 flex-1">
                      <p className={cn("truncate text-sm", isRead ? "text-muted-foreground" : "font-medium")}>
                        {n.title}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">{n.text}</p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span className="text-[11px] text-muted-foreground">{n.time}</span>
                      {!isRead && <span className="size-1.5 rounded-full bg-primary" />}
                    </div>
                  </DropdownMenuItem>
                );
              })}
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="justify-center text-[13px] font-semibold text-primary"
                onClick={() => router.push(localizedHref(locale, "/notifications"))}
              >
                {t.notifications.viewAll}
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <CommandMenu open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  );
}
