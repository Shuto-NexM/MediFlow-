import { NotFoundContent } from "@/components/shared/not-found-content";
import { ja } from "@/lib/i18n/dictionaries";

export default function JaNotFound() {
  return (
    <NotFoundContent
      homeHref="/ja/dashboard"
      title={ja.notFound.title}
      description={ja.notFound.description}
      backHome={ja.notFound.backHome}
    />
  );
}
