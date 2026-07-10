"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useLocale, format } from "@/lib/i18n/locale-context";
import { useMediflowStore, type PlanId } from "@/features/mediflow/mediflow-store";
import { cn } from "@/lib/utils";

export function ChangePlanDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { t } = useLocale();
  const { currentPlanId, changePlan } = useMediflowStore();
  const [pendingId, setPendingId] = useState<PlanId | null>(null);

  const plans: { id: PlanId; name: string; price: string; desc: string }[] = [
    { id: "starter", name: t.settings.planStarterName, price: t.settings.planStarterPrice, desc: t.settings.planStarterDesc },
    { id: "professional", name: t.settings.planProfessionalName, price: t.settings.planProfessionalPrice, desc: t.settings.planProfessionalDesc },
    { id: "enterprise", name: t.settings.planEnterpriseName, price: t.settings.planEnterprisePrice, desc: t.settings.planEnterpriseDesc },
  ];

  function select(id: PlanId, name: string) {
    if (pendingId) return;
    setPendingId(id);
    setTimeout(() => {
      changePlan(id);
      toast.success(format(t.settings.planChangedToast, { name }));
      setPendingId(null);
      onOpenChange(false);
    }, 450);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{t.settings.changePlanDialogTitle}</DialogTitle>
          <DialogDescription>{t.settings.changePlanDescription}</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-3">
          {plans.map((p) => {
            const isCurrent = p.id === currentPlanId;
            return (
              <div
                key={p.id}
                className={cn(
                  "flex items-center justify-between gap-3 rounded-xl border p-4",
                  isCurrent ? "border-primary bg-accent/40" : "border-border"
                )}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[14px] font-bold text-foreground">{p.name}</span>
                    {isCurrent && (
                      <span className="flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground">
                        <Check className="size-2.5" /> {t.settings.currentPlanBadge}
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 text-[13px] font-semibold text-foreground/80">{p.price}</div>
                  <div className="mt-0.5 text-[12px] text-muted-foreground">{p.desc}</div>
                </div>
                <Button variant={isCurrent ? "outline" : "default"} disabled={isCurrent || !!pendingId} onClick={() => select(p.id, p.name)}>
                  {pendingId === p.id && <Loader2 className="size-4 animate-spin" />}
                  {t.settings.selectPlan}
                </Button>
              </div>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}
