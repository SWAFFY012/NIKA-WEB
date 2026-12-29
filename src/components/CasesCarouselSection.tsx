"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import CircularCarousel, {
  type CircularCarouselItem,
} from "@/components/ui/CircularCarousel";
import { BlurReveal } from "@/components/ui/blur-reveal";
import { Reveal } from "@/components/ui/reveal";

const CASE_ITEMS: CircularCarouselItem[] = [
  {
    src: "/images/case-balayage.jpg",
    alt: "Балаяж и мягкие волны",
    title: "Балаяж",
    subtitle: "Волосы",
  },
  {
    src: "/images/IMAGE 2026-12-27 20_14_34.jpg",
    alt: "Жемчужный блеск — маникюр",
    title: "Жемчужный блеск",
    subtitle: "Ногти",
  },
  {
    src: "/images/case-lashes.jpg",
    alt: "Ламинирование ресниц и бровей",
    title: "Ресницы и брови",
    subtitle: "Взгляд",
  },
  {
    src: "/images/nails-art.jpg",
    alt: "Нюдовый маникюр с укреплением",
    title: "Нюдовый маникюр",
    subtitle: "Ногти",
  },
  {
    src: "/images/IMAGE 2026-12-27 20_14_36.jpg",
    alt: "Классический френч",
    title: "Френч",
    subtitle: "Ногти",
  },
  {
    src: "/images/hair-art.jpg",
    alt: "Мягкие локоны и тонирование",
    title: "Тонирование",
    subtitle: "Волосы",
  },
  {
    src: "/images/IMAGE 2026-12-27 20_14_38.jpg",
    alt: "Бордовое покрытие гель-лак",
    title: "Бордо",
    subtitle: "Ногти",
  },
  {
    src: "/images/cosmetology-art.jpg",
    alt: "Эстетический уход за лицом",
    title: "Уход за лицом",
    subtitle: "Косметология",
  },
  {
    src: "/images/IMAGE 2026-12-27 20_14_40.jpg",
    alt: "Нежный розовый маникюр",
    title: "Нежный розовый",
    subtitle: "Ногти",
  },
  {
    src: "/images/brows.jpg",
    alt: "Архитектура и укладка бровей",
    title: "Архитектура бровей",
    subtitle: "Брови",
  },
  {
    src: "/images/IMAGE 2026-12-27 20_14_42.jpg",
    alt: "Розовый глянец",
    title: "Розовый глянец",
    subtitle: "Ногти",
  },
  {
    src: "/images/IMAGE 2026-12-27 20_14_43.jpg",
    alt: "Натуральный нюд",
    title: "Натуральный нюд",
    subtitle: "Ногти",
  },
  {
    src: "/images/IMAGE 2026-12-27 20_14_45.jpg",
    alt: "Синий маникюр с блёстками",
    title: "Синий с блёстками",
    subtitle: "Ногти",
  },
];

export function CasesCarouselSection() {
  return (
    <section
      id="cases"
      className="section-cream py-6 md:py-16 overflow-hidden"
    >
      <div className="wrap text-center mb-1 md:mb-6">
        <Reveal delay={0} y={18}>
          <p className="text-[11px] md:text-xs font-medium tracking-[0.2em] uppercase text-[var(--ink-muted)] mb-1.5 md:mb-3">
            Работы мастеров
          </p>
        </Reveal>
        <BlurReveal
          as="h2"
          inView
          speedReveal={1.8}
          speedSegment={0.65}
          className="headline"
        >
          Кейсы студии «Ника»
        </BlurReveal>
        <Reveal delay={0.18} y={20}>
          <p className="intro !mb-0 !mt-2 md:!mt-4">
            Листайте объёмное кольцо вручную или нажмите на кадр, чтобы
            рассмотреть работу ближе.
          </p>
        </Reveal>
      </div>

      {/* Massive 3D bendable cylinder carousel bleeding past both viewport edges */}
      <motion.div
        initial={{ opacity: 0, x: -72 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.95, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative -mx-8 w-[calc(100%+4rem)] md:mx-0 md:w-full h-[430px] md:h-[620px]"
      >
        <CircularCarousel
          items={CASE_ITEMS}
          preset="cylinder"
          intro="rise"
          cardWidth={390}
          aspectRatio={1}
          speed={14}
          captions={false}
          gap={24}
          tilt={-9}
          curve={1}
          perspective={2600}
          autoplay="drift"
          interval={3}
          direction="left"
          momentum={0.58}
          snap
          pauseOnHover
          focusOnClick
          draggable
          parallax={0.63}
          stretch={0.62}
          fadeColor="#0f1c17"
          depthFade={0.42}
          innerShade={0.69}
          cornerRadius={1}
        />
      </motion.div>

      <Reveal delay={0.12} y={16} className="wrap text-center mt-1 md:mt-6">
        <Link
          href="/gallery"
          className="inline-flex items-center gap-2.5 rounded-full border border-[#e5ccaa]/30 bg-white/[0.06] backdrop-blur-md px-7 py-3.5 text-sm font-semibold text-[#FAF4E9] transition-colors hover:bg-white/[0.14] hover:border-[#e5ccaa]/60"
        >
          <span>Открыть полную галерею</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </Reveal>
    </section>
  );
}
