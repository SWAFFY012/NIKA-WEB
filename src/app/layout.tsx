import type { Metadata } from "next";
import "./fonts.css";
import "./globals.css";
import "./studio.css";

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
    <html lang="ru" className="scroll-smooth">
      <body className="bg-[var(--surface-cream)] text-[var(--ink-primary)] font-sans antialiased selection:bg-[var(--accent-gold)]/25 selection:text-[var(--ink-primary)] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
