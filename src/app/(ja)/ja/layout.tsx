import { LocaleProvider } from "@/lib/i18n/locale-context";

export default function JaLocaleLayout({ children }: { children: React.ReactNode }) {
  return <LocaleProvider locale="ja">{children}</LocaleProvider>;
}
