"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Phone } from "lucide-react";
import { SALON_INFO } from "@/data/salon";
import { GallerySection } from "@/components/GallerySection";
import { ContactsFooter } from "@/components/ContactsFooter";
import { FlutedGlassBg } from "@/components/ui/fluted-glass-bg";

export default function GalleryPage() {
  const router = useRouter();

  return (
    <div className="relative min-h-screen bg-transparent text-[#FAF4E9]">
      <FlutedGlassBg />
      <div className="relative z-10">
      <header
        className="fixed inset-x-0 top-0 z-40 border-b border-[#e5ccaa]/25 backdrop-blur-xl"
        style={{ background: "rgba(229, 204, 170, 0.16)" }}
      >
        <div className="wrap grid grid-cols-3 items-center py-3.5 gap-4">
          <div className="flex justify-start">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#FAF4E9] hover:text-[#e5ccaa] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>На главную</span>
            </Link>
          </div>

          <div className="flex justify-center">
            <Link href="/" className="wordmark text-center hidden sm:block !text-3xl leading-none">
              Ника
              <small className="!text-[#e5ccaa] !text-xs mt-0.5">Салон красоты</small>
            </Link>
          </div>

          <div className="flex items-center justify-end gap-3">
            <a
              href={`tel:${SALON_INFO.phoneRaw}`}
              className="hidden md:inline-flex items-center gap-1.5 text-sm font-medium text-[#FAF4E9]/90 hover:text-[#e5ccaa] transition-colors"
            >
              <Phone className="h-4 w-4" />
              {SALON_INFO.phoneDisplay}
            </a>
            <Link
              href="/#booking"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#e5ccaa] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#14221d] transition-colors hover:bg-[#eed9be]"
            >
              <span>Записаться</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      <main className="pt-20">
        <GallerySection
          onChoose={(categoryId) => {
            router.push(`/directions/${categoryId}`);
          }}
        />
      </main>

      <ContactsFooter onBookClick={() => router.push("/#booking")} />
      </div>
    </div>
  );
}
