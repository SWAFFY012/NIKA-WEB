import type { Metadata } from "next";
import "./fonts.css";
import "./globals.css";
import "./studio.css";
import { DarkGradientBg } from "@/components/ui/elegant-dark-pattern";
import { PageTransitionOverlay } from "@/components/PageTransitionOverlay";

export const metadata: Metadata = {
  title: "Ника — салон красоты на Кастанаевской | Онлайн-запись",
  description:
    "Салон красоты «Ника» у метро Пионерская (Кастанаевская 54к3, ТЦ Давыдково). Стрижки, окрашивание, маникюр, педикюр, косметология, брови. Рейтинг 5.0 на Яндекс Картах.",
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "64x64", type: "image/png" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="scroll-smooth">
      <body className="bg-[#0f1c17] text-[#FAF4E9] font-sans antialiased selection:bg-[var(--accent-gold)]/25 selection:text-[#FAF4E9] overflow-x-hidden">
        <div id="nika-page-root">
          <DarkGradientBg>{children}</DarkGradientBg>
        </div>
        <PageTransitionOverlay />
      </body>
    </html>
  );
}
