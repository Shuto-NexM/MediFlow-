import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function AgentAvatar({
  name,
  color = "bg-slate-500",
  className,
  size = "size-7",
}: {
  name: string;
  color?: string;
  className?: string;
  size?: string;
}) {
  return (
    <Avatar className={cn(size, className)}>
      <AvatarFallback className={cn("text-[11px] font-medium text-white", color)}>
        {initials(name)}
      </AvatarFallback>
    </Avatar>
  );
}

const palette = [
  "bg-violet-500",
  "bg-blue-500",
  "bg-emerald-500",
  "bg-amber-500",
  "bg-rose-500",
  "bg-cyan-500",
  "bg-fuchsia-500",
];

export function colorForName(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return palette[Math.abs(hash) % palette.length];
}
