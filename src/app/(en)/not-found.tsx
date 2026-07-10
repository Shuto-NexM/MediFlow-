import { NotFoundContent } from "@/components/shared/not-found-content";
import { en } from "@/lib/i18n/dictionaries";

export default function NotFound() {
  return (
    <NotFoundContent
      homeHref="/dashboard"
      title={en.notFound.title}
      description={en.notFound.description}
      backHome={en.notFound.backHome}
    />
  );
}
