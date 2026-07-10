import Link from "next/link";
import { CalendarX } from "lucide-react";

export function NotFoundContent({
  homeHref,
  title,
  description,
  backHome,
}: {
  homeHref: string;
  title: string;
  description: string;
  backHome: string;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-4 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-muted">
        <CalendarX className="size-6 text-muted-foreground" />
      </div>
      <div>
        <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">{description}</p>
      </div>
      <Link
        href={homeHref}
        className="mt-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
      >
        {backHome}
      </Link>
    </div>
  );
}
