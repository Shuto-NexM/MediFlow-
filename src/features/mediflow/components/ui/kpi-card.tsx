import { cn } from "@/lib/utils";

export function KpiCard({
  label,
  value,
  trend,
  trendPositive,
  sub,
  dotColor,
  className,
}: {
  label: string;
  value: string;
  trend?: string;
  trendPositive?: boolean;
  sub?: string;
  dotColor?: string;
  className?: string;
}) {
  return (
    <div className={cn("min-w-0 rounded-2xl border border-border bg-card p-5", className)}>
      <div className="flex items-start justify-between gap-1.5">
        <div className="text-[13px] font-semibold leading-snug text-muted-foreground">{label}</div>
        {dotColor && (
          <span className="mt-1 size-2 shrink-0 rounded-full" style={{ background: dotColor }} />
        )}
      </div>
      <div className="mt-2.5 whitespace-nowrap text-[28px] font-bold tracking-tight text-foreground">
        {value}
      </div>
      {(trend || sub) && (
        <div className="mt-2 flex flex-wrap items-baseline gap-1.5">
          {trend && (
            <span
              className={cn(
                "whitespace-nowrap text-[11.5px] font-bold",
                trendPositive === false ? "text-[oklch(0.6_0.12_40)]" : "text-[oklch(0.55_0.13_165)]"
              )}
            >
              {trend}
            </span>
          )}
          {sub && <span className="whitespace-nowrap text-xs text-muted-foreground">{sub}</span>}
        </div>
      )}
    </div>
  );
}

export function MiniStat({
  label,
  value,
  iconBg,
  iconColor,
  iconRadius = "4px",
}: {
  label: string;
  value: string;
  iconBg: string;
  iconColor: string;
  iconRadius?: string;
}) {
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-border bg-card p-4">
      <div
        className="flex size-9 shrink-0 items-center justify-center rounded-[10px]"
        style={{ background: iconBg }}
      >
        <div className="size-3.5" style={{ background: iconColor, borderRadius: iconRadius }} />
      </div>
      <div className="min-w-0">
        <div className="text-[11px] font-semibold leading-tight text-muted-foreground">{label}</div>
        <div className="mt-0.5 whitespace-nowrap text-lg font-bold tracking-tight text-foreground">
          {value}
        </div>
      </div>
    </div>
  );
}
