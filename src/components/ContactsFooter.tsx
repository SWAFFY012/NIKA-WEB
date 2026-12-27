"use client";

import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { SALON_INFO } from "@/data/salon";

export function ContactsFooter({ onBookClick }: { onBookClick: () => void }) {
  return (
    <footer
      id="contacts"
      className="bg-[var(--surface-cream)] text-[var(--ink-primary)] pt-20 md:pt-28 pb-12"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-[var(--surface-sand)] p-7 sm:p-9">
            <div>
              <p className="text-sm font-medium text-[var(--ink-muted)] mb-2">
                Контакты и маршрут
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-normal leading-tight">
                Ждём вас в «Нике»
              </h2>

              <div className="mt-7 space-y-4 text-sm sm:text-base">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#9A7B3E] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">{SALON_INFO.address}</p>
                    <p className="text-sm text-[var(--ink-muted)]">
                      {SALON_INFO.addressDetail}
                    </p>
                    <p className="text-xs text-[var(--ink-muted)] mt-1">
                      м. {SALON_INFO.metro.join(" / ")}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#9A7B3E] shrink-0" />
                  <span>{SALON_INFO.hours}</span>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#9A7B3E] shrink-0" />
                  <a
                    href={`tel:${SALON_INFO.phoneRaw}`}
                    className="font-medium hover:underline"
                  >
                    {SALON_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onBookClick}
                className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-[var(--surface-espresso)] text-[#F6F1E9] px-6 py-3 text-sm font-medium hover:bg-[#425e52] transition-colors"
              >
                <span>Записаться онлайн</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href={SALON_INFO.yandexMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-white/70 px-5 py-3 text-sm font-medium hover:bg-white transition-colors"
              >
                <span>Открыть в Яндекс Картах</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 min-h-[340px] rounded-3xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--surface-sand)]">
            <iframe
              title="Салон красоты Ника на Яндекс Картах"
              src={SALON_INFO.yandexMapEmbedUrl}
              className="w-full h-full min-h-[340px] border-0"
              loading="lazy"
              allowFullScreen
            />
          </div>
        </div>

        <div className="pt-8 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[var(--ink-muted)]">
          <div className="flex items-center gap-3">
            <span className="font-display text-2xl text-[var(--ink-primary)]">
              Ника
            </span>
            <span>· Салон красоты, ул. Кастанаевская 54к3</span>
          </div>
          <p>© {new Date().getFullYear()} Салон красоты «Ника». Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}
