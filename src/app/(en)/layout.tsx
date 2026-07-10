import type { Metadata } from "next";
import "@/app/globals.css";
import { Providers } from "@/components/shared/providers";

export const metadata: Metadata = {
  title: "MediFlow — Healthcare Booking & Clinic Operations",
  description:
    "MediFlow helps clinics run scheduling, patients, and providers from one operational hub, with AI-assisted booking and no-show insights. A NexM concept product.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
