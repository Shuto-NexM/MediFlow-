import AppLayout from "@/app/(en)/(app)/layout";
import { LocaleProvider } from "@/lib/i18n/locale-context";

export default function JaAppLayout({ children }: { children: React.ReactNode }) {
  return (
    <LocaleProvider locale="ja">
      <AppLayout>{children}</AppLayout>
    </LocaleProvider>
  );
}
