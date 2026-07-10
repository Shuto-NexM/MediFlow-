"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { ChevronsLeft, ChevronsRight, LogOut } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { navItems } from "@/features/mediflow/nav-items";
import { BrandLogo, BrandMark } from "@/features/mediflow/components/brand-logo";
import { useLocale, localizedHref } from "@/lib/i18n/locale-context";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const CURRENT_USER = {
  name: "Rachel Moreno",
  role: "Front Desk",
  roleJa: "受付",
};

export function Sidebar({ className }: { className?: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const { locale, t } = useLocale();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "hidden md:flex h-full flex-col border-r border-sidebar-border bg-sidebar transition-[width] duration-200 ease-out",
        collapsed ? "w-[68px]" : "w-[240px]",
        className
      )}
    >
      <div
        className={cn(
          "flex h-14 items-center justify-between border-b border-sidebar-border px-4",
          collapsed && "justify-center px-0"
        )}
      >
        {collapsed ? <BrandMark /> : <BrandLogo />}
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.map((item) => {
          const href = localizedHref(locale, item.href);
          const label = t.nav[item.key];
          const active = pathname === href || pathname.startsWith(href + "/");
          const link = (
            <Link
              key={item.href}
              href={href}
              className={cn(
                "group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
                collapsed && "justify-center px-0",
                active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
              )}
            >
              {active && (
                <motion.span
                  layoutId="sidebar-active-pill"
                  className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full bg-sidebar-primary"
                  transition={{ type: "spring", stiffness: 500, damping: 40 }}
                />
              )}
              <item.icon className="size-[18px] shrink-0" />
              {!collapsed && <span className="flex-1 truncate">{label}</span>}
            </Link>
          );

          if (collapsed) {
            return (
              <Tooltip key={item.href}>
                <TooltipTrigger render={link} />
                <TooltipContent side="right">{label}</TooltipContent>
              </Tooltip>
            );
          }
          return link;
        })}
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <button
          onClick={() => setCollapsed((c) => !c)}
          className={cn(
            "mb-2 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-sidebar-foreground/60 outline-none hover:bg-sidebar-accent/60 hover:text-sidebar-foreground focus-visible:ring-3 focus-visible:ring-ring/50",
            collapsed && "justify-center px-0"
          )}
        >
          {collapsed ? (
            <ChevronsRight className="size-4" />
          ) : (
            <>
              <ChevronsLeft className="size-4" /> {t.common.collapse}
            </>
          )}
        </button>

        <DropdownMenu>
          <DropdownMenuTrigger
            className={cn(
              "flex w-full items-center gap-2 rounded-lg p-2 text-left hover:bg-sidebar-accent/60",
              collapsed && "justify-center"
            )}
          >
            <Avatar className="size-7">
              <AvatarFallback className="bg-accent text-[11px] text-accent-foreground">
                RM
              </AvatarFallback>
            </Avatar>
            {!collapsed && (
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold leading-tight">{CURRENT_USER.name}</p>
                <p className="truncate text-[11px] leading-tight text-sidebar-foreground/60">
                  {locale === "ja" ? CURRENT_USER.roleJa : CURRENT_USER.role}
                </p>
              </div>
            )}
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" side="top" className="w-56">
            <DropdownMenuItem
              render={
                <Link href={localizedHref(locale, "/settings")}>{t.common.accountSettings}</Link>
              }
            />
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => router.push(localizedHref(locale, "/"))}>
              <LogOut className="mr-1 size-4" /> {t.common.logout}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </aside>
  );
}
