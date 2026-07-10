import { cn } from "@/lib/utils";
import { avatarPalette } from "@/features/mediflow/mock/colors";

const SIZE_CLASSES = {
  sm: "size-[26px] text-[10.5px]",
  md: "size-[30px] text-[11px]",
  lg: "size-14 text-[19px]",
};

export function InitialsAvatar({
  seed,
  initials,
  size = "md",
  className,
}: {
  seed: string;
  initials: string;
  size?: keyof typeof SIZE_CLASSES;
  className?: string;
}) {
  const palette = avatarPalette(seed);
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full font-bold",
        SIZE_CLASSES[size],
        className
      )}
      style={{ background: palette.bg, color: palette.fg }}
    >
      {initials}
    </div>
  );
}

export function PatientAvatar({ id, initials, size = "md", className }: { id: string; initials: string; size?: keyof typeof SIZE_CLASSES; className?: string }) {
  return <InitialsAvatar seed={id} initials={initials} size={size} className={className} />;
}

export function ProviderAvatar({ id, initials, size = "md", className }: { id: string; initials: string; size?: keyof typeof SIZE_CLASSES; className?: string }) {
  return <InitialsAvatar seed={id} initials={initials} size={size} className={className} />;
}
