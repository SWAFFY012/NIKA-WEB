"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Star, Clock } from "lucide-react";
import { HERO_IMAGES, MARQUEE_ITEMS, SALON_INFO } from "@/data/salon";

export function Hero({ onBookClick }: { onBookClick: () => void }) {
  return (
    <section className="sage relative min-h-[92vh] flex flex-col justify-between overflow-hidden bg-[var(--surface-espresso)]">
      {/* Background editorial photo */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGES.main}
          alt="Салон красоты Ника — интерьер и атмосфера"
          className="w-full h-full object-cover object-center scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface-espresso)]/90 via-[var(--surface-espresso)]/45 to-[var(--surface-espresso)]/35" />
      </div>

      {/* Top spacer for fixed navbar */}
      <div className="h-24" />

      {/* Main editorial content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-10 pb-14 md:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          {/* Rating + location pill */}
          <div className="inline-flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 text-xs sm:text-sm text-white/95 mb-7">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Star className="w-3.5 h-3.5 fill-[var(--accent-gold)] text-[var(--accent-gold)]" />
              {SALON_INFO.rating} на Яндекс Картах
            </span>
            <span className="text-white/40">|</span>
            <span className="inline-flex items-center gap-1.5 text-white/85">
              <MapPin className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
              м. Пионерская, Кастанаевская 54к3
            </span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[82px] leading-[0.98] tracking-tight text-[#F6F1E9] font-normal">
            Красота, к которой хочется возвращаться
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#F6F1E9]/80 max-w-xl leading-relaxed font-light">
            Камерный салон красоты «Ника» в ТЦ «Давыдково». Стрижки, окрашивание,
            маникюр, косметология и уход в 4 руки — бережно, точно и без суеты.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onBookClick}
              className="group cursor-pointer inline-flex items-center gap-2.5 rounded-full bg-[#F6F1E9] text-[var(--ink-primary)] px-7 py-4 text-sm sm:text-base font-medium transition-all duration-300 hover:bg-white hover:shadow-[0_10px_30px_rgba(229,204,170,0.3)]"
            >
              <span>Записаться онлайн</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <a
              href="#prices"
              className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/5 backdrop-blur-sm text-white px-7 py-4 text-sm sm:text-base font-medium transition-colors hover:bg-white/15"
            >
              Смотреть прайс
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6 text-xs sm:text-sm text-[#F6F1E9]/70">
            <span className="inline-flex items-center gap-2">
              <Clock className="w-4 h-4 text-[var(--accent-gold)]" />
              {SALON_INFO.hours}
            </span>
            <span>ТЦ «Давыдково», 1 этаж, пав. 8 и 11</span>
          </div>
        </motion.div>
      </div>

      {/* Bottom infinite service ticker */}
      <div className="relative z-10 border-t border-white/15 bg-[var(--surface-espresso)]/70 backdrop-blur-md py-3.5 overflow-hidden marquee-group">
        <div className="animate-marquee-left flex items-center gap-8 text-xs sm:text-sm text-[#F6F1E9]/85 tracking-wide">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-8 shrink-0">
              <span>{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-gold)]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
