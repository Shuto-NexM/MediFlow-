import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export function AIInsightCard({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mf-ai-card rounded-2xl p-5", className)}>
      <div className="mb-3 flex items-center gap-2">
        <div className="flex size-[18px] items-center justify-center rounded-[5px] bg-[oklch(0.6_0.13_180)]">
          <Sparkles className="size-3 text-white" />
        </div>
        <div className="text-[13.5px] font-bold" style={{ color: "var(--mf-ai-card-title)" }}>{title}</div>
      </div>
      <div className="text-[13.5px] leading-relaxed" style={{ color: "var(--mf-ai-card-text)" }}>{children}</div>
    </div>
  );
}
