import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ника — салон красоты на Кастанаевской | Онлайн-запись",
  description:
    "Салон красоты «Ника» у метро Пионерская (Кастанаевская 54к3, ТЦ Давыдково). Стрижки, окрашивание, маникюр, педикюр, косметология, брови. Рейтинг 5.0 на Яндекс Картах.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${cormorant.variable} ${manrope.variable} scroll-smooth`}
    >
      <body className="bg-[var(--surface-cream)] text-[var(--ink-primary)] font-sans antialiased selection:bg-[var(--accent-gold)]/25 selection:text-[var(--ink-primary)] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
