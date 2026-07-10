import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={cn("relative inline-block size-[30px] shrink-0", className)}>
      <span
        className="absolute left-0 top-[2px] size-5 rounded-full"
        style={{ background: "oklch(0.5 0.12 250)" }}
      />
      <span
        className="absolute bottom-[2px] right-0 size-5 rounded-full opacity-85"
        style={{ background: "oklch(0.78 0.1 180)" }}
      />
    </span>
  );
}

export function BrandLogo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <BrandMark />
      <span
        className="text-[16.5px] font-extrabold tracking-[-0.02em]"
        style={{ color: "oklch(0.24 0.03 255)" }}
      >
        MediFlow
      </span>
    </span>
  );
}
