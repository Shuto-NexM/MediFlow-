import { cn } from "@/lib/utils";

export function BarTrendChart({
  bars,
  height = 120,
}: {
  bars: { label: string; height: number; highlighted?: boolean }[];
  height?: number;
}) {
  return (
    <div className="flex items-end gap-3.5 px-1" style={{ height }}>
      {bars.map((b, i) => (
        <div key={i} className="flex flex-1 flex-col items-center gap-2">
          <div
            className={cn("w-full max-w-9 rounded-t-md rounded-b-[3px]", b.highlighted ? "bg-primary" : "bg-muted")}
            style={{ height: b.height }}
          />
          <div className="text-[11.5px] font-medium text-muted-foreground">{b.label}</div>
        </div>
      ))}
    </div>
  );
}

export function GroupedBarChart({
  rows,
  height = 110,
}: {
  rows: { label: string; a: number; b: number }[];
  height?: number;
}) {
  return (
    <div className="flex items-end gap-5 px-1" style={{ height }}>
      {rows.map((r, i) => (
        <div key={i} className="flex flex-1 flex-col items-center gap-2">
          <div className="flex h-[86px] w-full max-w-11 items-end gap-[3px]">
            <div className="flex-1 rounded-t-[4px] rounded-b-[2px] bg-primary" style={{ height: r.a }} />
            <div className="flex-1 rounded-t-[4px] rounded-b-[2px] bg-[oklch(0.62_0.14_40)]" style={{ height: r.b }} />
          </div>
          <div className="text-[11.5px] font-medium text-muted-foreground">{r.label}</div>
        </div>
      ))}
    </div>
  );
}

export function DonutStat({
  degrees,
  centerValue,
  centerLabel,
  footer,
  size = 112,
  color = "oklch(0.55 0.12 250)",
}: {
  degrees: number;
  centerValue: string;
  centerLabel: string;
  footer?: string;
  size?: number;
  color?: string;
}) {
  const inner = size - 30;
  return (
    <div className="flex flex-col items-center">
      <div
        className="my-2 flex items-center justify-center rounded-full"
        style={{
          width: size,
          height: size,
          background: `conic-gradient(${color} 0deg ${degrees}deg, var(--mf-donut-track) ${degrees}deg 360deg)`,
        }}
      >
        <div
          className="flex flex-col items-center justify-center rounded-full bg-card"
          style={{ width: inner, height: inner }}
        >
          <div className="text-[21px] font-extrabold text-foreground">{centerValue}</div>
          <div className="text-[10.5px] text-muted-foreground">{centerLabel}</div>
        </div>
      </div>
      {footer && <div className="text-center text-xs text-muted-foreground">{footer}</div>}
    </div>
  );
}

export function ProgressBarRow({
  label,
  pct,
  valueLabel,
  color = "oklch(0.55 0.12 250)",
}: {
  label: string;
  pct: number;
  valueLabel?: string;
  color?: string;
}) {
  return (
    <div>
      <div className="mb-1.5 flex justify-between text-[13px]">
        <span className="font-semibold text-foreground/90">{label}</span>
        <span className="font-semibold text-muted-foreground">{valueLabel ?? `${pct}%`}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}
