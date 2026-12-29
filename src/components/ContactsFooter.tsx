"use client";

import Link from "next/link";
import { Star } from "lucide-react";
import { SALON_INFO, SERVICE_CATEGORIES } from "@/data/salon";

export function ContactsFooter({ onBookClick }: { onBookClick: () => void }) {
  const telegramUrl = `https://t.me/${SALON_INFO.telegramUsername}`;
  const whatsappUrl = `https://wa.me/${SALON_INFO.whatsappNumber}`;

  return (
    <footer className="relative overflow-hidden bg-[#0c1713]/85 border-t border-[#e5ccaa]/12 text-[#FAF4E9] pt-16 md:pt-20 pb-8 backdrop-blur-md">
      <div className="wrap relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12">
          {/* Column 1: Brand & Rating */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <span className="font-display text-4xl font-medium tracking-[-0.02em] text-[#FAF4E9]">
                Ника{" "}
                <span className="italic text-[#e5ccaa] font-normal">
                  Studio
                </span>
              </span>
            </Link>
            <p className="text-[15.5px] leading-relaxed text-[#FAF4E9]/75 max-w-xs">
              Камерная студия красоты у метро «Пионерская». Волосы, ногтевой
              сервис, косметология, брови и ресницы — ежедневно и с заботой.
            </p>
            <a
              href={SALON_INFO.yandexMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[15.5px] font-medium text-[#e5ccaa] hover:underline underline-offset-4"
            >
              <span>Яндекс Карты: {SALON_INFO.rating}</span>
              <Star className="w-4 h-4 fill-current" />
              <span>· 120+ отзывов</span>
            </a>
          </div>

          {/* Column 2: Directions */}
          <div className="lg:col-span-2">
            <h3 className="text-[16px] font-semibold tracking-wide text-[#FAF4E9] mb-4">
              Направления
            </h3>
            <ul className="space-y-3 text-[15.5px] text-[#FAF4E9]/75">
              {SERVICE_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/directions/${cat.id}`}
                    className="hover:text-[#e5ccaa] transition-colors"
                  >
                    {cat.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/gallery"
                  className="hover:text-[#e5ccaa] transition-colors"
                >
                  Галерея работ
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Studio Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-[16px] font-semibold tracking-wide text-[#FAF4E9] mb-4">
              Студия
            </h3>
            <ul className="space-y-3 text-[15.5px] text-[#FAF4E9]/75">
              <li>
                <Link
                  href="/#directions"
                  className="hover:text-[#e5ccaa] transition-colors"
                >
                  Наши направления
                </Link>
              </li>
              <li>
                <Link
                  href="/#cases"
                  className="hover:text-[#e5ccaa] transition-colors"
                >
                  Кейсы мастеров
                </Link>
              </li>
              <li>
                <Link
                  href="/#reviews"
                  className="hover:text-[#e5ccaa] transition-colors"
                >
                  Отзывы гостей
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onBookClick}
                  className="cursor-pointer hover:text-[#e5ccaa] transition-colors"
                >
                  Онлайн-запись
                </button>
              </li>
              <li>
                <Link
                  href="/contacts"
                  className="hover:text-[#e5ccaa] transition-colors"
                >
                  Контакты и маршрут
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Developer */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[16px] font-semibold tracking-wide text-[#FAF4E9] mb-4">
              Связаться
            </h3>
            <a
              href={`tel:${SALON_INFO.phoneRaw}`}
              className="block text-[22px] font-semibold text-[#FAF4E9] hover:text-[#e5ccaa] transition-colors"
            >
              {SALON_INFO.phoneDisplay}
            </a>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-[15.5px] text-[#e5ccaa]">
              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline underline-offset-4"
              >
                Telegram @{SALON_INFO.telegramUsername}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline underline-offset-4"
              >
                WhatsApp
              </a>
            </div>
            <p className="text-[15.5px] leading-relaxed text-[#FAF4E9]/75 pt-1">
              {SALON_INFO.address}
              <br />
              {SALON_INFO.addressDetail}
            </p>
            <p className="text-[15.5px] text-[#FAF4E9]/65">{SALON_INFO.hours}</p>

            <div className="pt-3">
              <p className="text-[16px] font-semibold text-[#FAF4E9] mb-1">
                Разработчик сайта
              </p>
              <a
                href="https://alyy-web.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[15.5px] text-[#FAF4E9]/75 underline underline-offset-4 hover:text-[#e5ccaa] transition-colors"
              >
                alyy-web.vercel.app
              </a>
            </div>
          </div>
        </div>

        {/* Bottom clean copyright row */}
        <div className="border-t border-[#FAF4E9]/14 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[15px] text-[#FAF4E9]/65">
          <p>
            © {new Date().getFullYear()} Салон красоты «Ника». Москва, ул.
            Кастанаевская, 54, корп. 3.
          </p>
        </div>
      </div>

      {/* Giant subtle bottom watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden text-center font-display font-semibold tracking-[-0.04em] text-[#FAF4E9]/[0.04] leading-[0.82] mt-4 -mb-6 text-[clamp(72px,15vw,210px)] whitespace-nowrap"
      >
        Ника Studio
      </div>
    </footer>
  );
}
