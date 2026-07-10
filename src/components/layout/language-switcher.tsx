"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useLocale } from "@/lib/i18n/locale-context";

function toEnglishPath(pathname: string) {
  if (pathname === "/ja") return "/";
  if (pathname.startsWith("/ja/")) return pathname.slice(3);
  return pathname;
}

function toJapanesePath(pathname: string) {
  if (pathname.startsWith("/ja")) return pathname;
  if (pathname === "/") return "/ja";
  return `/ja${pathname}`;
}

export function LanguageSwitcher({ className }: { className?: string }) {
  const pathname = usePathname();
  const { locale, t } = useLocale();

  const enHref = toEnglishPath(pathname);
  const jaHref = toJapanesePath(pathname);

  return (
    <div
      className={cn(
        "flex items-center rounded-full border border-border bg-muted/40 p-0.5 text-xs font-medium",
        className
      )}
    >
      <Link
        href={enHref}
        className={cn(
          "rounded-full px-2.5 py-1 transition-colors",
          locale === "en"
            ? "bg-background text-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        {t.languageSwitcher.en}
      </Link>
      <Link
        href={jaHref}
        className={cn(
          "rounded-full px-2.5 py-1 transition-colors",
          locale === "ja"
            ? "bg-background text-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        {t.languageSwitcher.ja}
      </Link>
    </div>
  );
}
