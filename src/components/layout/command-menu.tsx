"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { navItems } from "@/features/mediflow/nav-items";
import { getPatients } from "@/features/mediflow/mock/patients";
import { getProviders } from "@/features/mediflow/mock/providers";
import { Stethoscope } from "lucide-react";
import { useLocale, localizedHref } from "@/lib/i18n/locale-context";

export function CommandMenu({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const { locale, t } = useLocale();
  const patients = getPatients(locale);
  const providers = getProviders(locale);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  const go = (href: string) => {
    onOpenChange(false);
    router.push(localizedHref(locale, href));
  };

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title={t.commandMenu.groupPages}
      description={t.commandMenu.placeholder}
    >
      <CommandInput placeholder={t.commandMenu.placeholder} />
      <CommandList>
        <CommandEmpty>{t.commandMenu.noResults}</CommandEmpty>
        <CommandGroup heading={t.commandMenu.groupPages}>
          {navItems.map((item) => (
            <CommandItem key={item.href} value={t.nav[item.key]} onSelect={() => go(item.href)}>
              <item.icon className="size-4" />
              {t.nav[item.key]}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading={t.commandMenu.groupPatients}>
          {patients.slice(0, 8).map((p) => (
            <CommandItem key={p.id} value={`${p.name} ${p.mrn}`} onSelect={() => go(`/patients/${p.id}`)}>
              <span className="flex size-4 items-center justify-center rounded-full bg-accent text-[9px] font-bold text-accent-foreground">
                {p.initials}
              </span>
              <span className="truncate">
                {p.name} · {p.mrn}
              </span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading={t.commandMenu.groupProviders}>
          {providers.map((p) => (
            <CommandItem key={p.id} value={p.name} onSelect={() => go("/providers")}>
              <Stethoscope className="size-4" />
              <span className="truncate">{p.name}</span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
