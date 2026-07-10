import "@/app/globals.css";
import { NotFoundContent } from "@/components/shared/not-found-content";
import { en } from "@/lib/i18n/dictionaries";

export default function GlobalNotFound() {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <NotFoundContent
          homeHref="/"
          title={en.notFound.title}
          description={en.notFound.description}
          backHome={en.notFound.backHome}
        />
      </body>
    </html>
  );
}
