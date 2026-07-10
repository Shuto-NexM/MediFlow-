import type { Metadata } from "next";
import "@/app/globals.css";
import { Providers } from "@/components/shared/providers";

export const metadata: Metadata = {
  title: "MediFlow — ヘルスケア予約・クリニック運営プラットフォーム",
  description:
    "MediFlowは、予約・患者・医療スタッフをひとつの運用ハブで管理し、AIによる予約支援と無断キャンセル予測でクリニック運営を支援します。NexMによるコンセプトプロダクトです。",
};

export default function JaRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" suppressHydrationWarning className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
