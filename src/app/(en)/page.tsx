"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2, CalendarClock, Users, Sparkles as SparklesIcon } from "lucide-react";
import { BrandLogo } from "@/features/mediflow/components/brand-logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { useLocale, localizedHref } from "@/lib/i18n/locale-context";

export default function LoginPage() {
  const { locale, t } = useLocale();
  const router = useRouter();
  const homeHref = localizedHref(locale, "/");
  const dashboardHref = localizedHref(locale, "/dashboard");
  const [pending, setPending] = useState(false);

  function enterDemo() {
    if (pending) return;
    setPending(true);
    setTimeout(() => router.push(dashboardHref), 500);
  }

  const points = [
    { Icon: SparklesIcon, title: t.login.point1Title, description: t.login.point1Description },
    { Icon: CalendarClock, title: t.login.point2Title, description: t.login.point2Description },
    { Icon: Users, title: t.login.point3Title, description: t.login.point3Description },
  ];

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-muted/20 px-4 py-10">
      <div className="mf-ai-glow pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(135deg,oklch(0.48_0.13_250_/_0.08),oklch(0.6_0.13_180_/_0.08))]" />

      <div className="absolute right-4 top-4">
        <LanguageSwitcher />
      </div>

      <Link href={homeHref} className="mb-8">
        <BrandLogo />
      </Link>

      <div className="grid w-full max-w-4xl items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
        <div className="order-2 max-w-md lg:order-1">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <SparklesIcon className="size-3.5" />
            {t.login.badge}
          </span>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-foreground">
            {t.login.heading}
          </h2>
          <div className="mt-6 space-y-5">
            {points.map(({ Icon, title, description }) => (
              <div key={title} className="flex gap-3">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-card">
                  <Icon className="size-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{title}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 rounded-lg border border-dashed border-border bg-card/50 px-3 py-2 text-xs text-muted-foreground">
            {t.login.demoNotice}
          </p>
        </div>

        <div className="order-1 w-full max-w-sm justify-self-center rounded-2xl border border-border bg-card p-6 shadow-xl shadow-primary/5 sm:p-8 lg:order-2 lg:justify-self-end">
          <h1 className="text-lg font-semibold tracking-tight">{t.login.welcomeBack}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{t.login.subtitle}</p>

          <Button size="lg" className="mt-6 w-full gap-1.5" onClick={enterDemo} disabled={pending}>
            {pending ? (
              <>
                <Loader2 className="size-4 animate-spin" /> {t.login.signingIn}
              </>
            ) : (
              <>
                {t.login.continueDemo} <ArrowRight className="size-4" />
              </>
            )}
          </Button>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs text-muted-foreground">{t.login.orDivider}</span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-1.5">
              <Label htmlFor="email">{t.login.emailLabel}</Label>
              <Input id="email" type="email" placeholder="you@clinic.com" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">{t.login.passwordLabel}</Label>
              <Input id="password" type="password" placeholder="••••••••" />
            </div>
            <Button type="button" variant="outline" className="w-full" onClick={enterDemo} disabled={pending}>
              {pending ? (
                <>
                  <Loader2 className="size-4 animate-spin" /> {t.login.signingIn}
                </>
              ) : (
                t.login.loginButton
              )}
            </Button>
          </form>
        </div>
      </div>

      <p className="mt-8 text-xs text-muted-foreground">{t.login.footerNote}</p>
    </div>
  );
}
