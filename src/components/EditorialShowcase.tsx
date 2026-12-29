"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { SERVICE_CATEGORIES } from "@/data/salon";
import { PopupCards } from "@/components/ui/popup-cards";
import ReadingMorphCard, {
  type ReadingScene,
  type ReadingStat,
} from "@/components/ui/reading-morph-card";
import { BlurReveal } from "@/components/ui/blur-reveal";
import { Reveal } from "@/components/ui/reveal";

const DIRECTION_SCENES: Record<string, ReadingScene[]> = {
  hair: [
    { src: "/images/hair-art.jpg", alt: "Стрижка и мягкие локоны" },
    { src: "/images/case-balayage.jpg", alt: "Балаяж и живой блеск волос" },
    { src: "/images/hero.jpg", alt: "Атмосфера студии красоты Ника" },
  ],
  nails: [
    { src: "/images/nails-art.jpg", alt: "Нюдовый маникюр с укреплением" },
    { src: "/images/IMAGE 2026-12-27 20_14_34.jpg", alt: "Жемчужный блеск" },
    { src: "/images/IMAGE 2026-12-27 20_14_36.jpg", alt: "Классический френч" },
    { src: "/images/IMAGE 2026-12-27 20_14_38.jpg", alt: "Бордовый гель-лак" },
    { src: "/images/IMAGE 2026-12-27 20_14_40.jpg", alt: "Нежный розовый" },
  ],
  cosmetology: [
    { src: "/images/cosmetology-art.jpg", alt: "Эстетический уход за лицом" },
    { src: "/images/case-lashes.jpg", alt: "Деликатный уход и сияние кожи" },
  ],
  brows: [
    { src: "/images/brows.jpg", alt: "Архитектура и укладка бровей" },
    { src: "/images/case-lashes.jpg", alt: "Ламинирование ресниц" },
    { src: "/images/cosmetology-art.jpg", alt: "Комплексный уход" },
  ],
};

const DIRECTION_DESCRIPTIONS: Record<string, string> = {
  hair: "Женские, мужские и детские стрижки, каре и каскад, стрижка горячими ножницами, бережное окрашивание и тонирование для естественного блеска.",
  nails:
    "Классический, комбинированный и аппаратный маникюр, выравнивание базой, укрепление гелем, наращивание и эстетичный педикюр с покрытием.",
  cosmetology:
    "Комбинированная чистка лица, деликатный пилинг и бережная депиляция для ровного тона, чистоты и здорового сияния кожи.",
  brows:
    "Архитектура и окрашивание бровей, долговременная укладка, уход за ресницами, прокол ушей и популярные комплексы в четыре руки.",
};

const DIRECTION_EYEBROWS: Record<string, string> = {
  hair: "Направление 01",
  nails: "Направление 02",
  cosmetology: "Направление 03",
  brows: "Направление 04",
};

/** Soft sage-gold ambient floor glow underneath the pop-up cards, brightening as they stand up. */
function FloorGlow() {
  return (
    <div
      data-still
      aria-hidden="true"
      className="pointer-events-none absolute -inset-x-[6vw] top-[45%] h-[70%] -z-10"
      style={{ opacity: "calc(0.08 + var(--rise) * 0.72)" }}
    >
      <div className="h-full w-full bg-[radial-gradient(closest-side,rgba(138,178,154,0.22),rgba(229,204,170,0.10)_55%,transparent_100%)]" />
    </div>
  );
}

export function EditorialShowcase() {
  const router = useRouter();

  return (
    <section id="directions" className="section-cream block-space overflow-x-clip">
      <div className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center mb-10 md:mb-12">
          <Reveal delay={0} y={18}>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--ink-muted)] mb-3">
              Четыре пространства заботы
            </p>
          </Reveal>
          <BlurReveal
            as="h2"
            inView
            speedReveal={1.8}
            speedSegment={0.65}
            className="headline"
          >
            Наши направления
          </BlurReveal>
          <Reveal delay={0.18} y={20}>
            <p className="intro !mb-0 !mt-4">
              Наведите на карточку, чтобы полистать кейсы и прочитать полное
              описание — кнопка «Прайс-лист» откроет все услуги и цены.
            </p>
          </Reveal>
        </div>

        {/* Mobile: crisp 2-column compact grid with same PopupCards scroll-linked stand-up animation */}
        <PopupCards
          order="center"
          bounce={0.8}
          angle={88}
          dim={0.45}
          className="relative grid grid-cols-2 gap-3 md:hidden"
        >
          {SERVICE_CATEGORIES.map((cat) => {
            const minPrice = Math.min(...cat.items.map((item) => item.price));
            const cover =
              DIRECTION_SCENES[cat.id]?.[0]?.src ?? "/images/hair-art.jpg";
            return (
              <Link
                key={cat.id}
                href={`/directions/${cat.id}`}
                className="group relative flex flex-col justify-end overflow-hidden rounded-2xl border border-[#e5ccaa]/22 bg-[#162721] aspect-[3/4] p-3"
              >
                <img
                  src={cover}
                  alt={cat.title}
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-active:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(15,28,23,0.18) 0%, rgba(15,28,23,0.12) 40%, rgba(15,28,23,0.86) 82%, rgba(15,28,23,0.96) 100%)",
                  }}
                />
                <div className="relative z-10 flex flex-col gap-1">
                  <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#e5ccaa]">
                    {DIRECTION_EYEBROWS[cat.id] ?? cat.shortTitle}
                  </span>
                  <h3 className="font-display text-[17px] leading-[1.12] font-semibold text-[#FAF4E9]">
                    {cat.title}
                  </h3>
                  <div className="mt-1 flex items-center justify-between text-[11px] text-[#FAF4E9]/82">
                    <span>от {minPrice.toLocaleString("ru-RU")} ₽</span>
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#e5ccaa]/35 bg-white/10 text-[#e5ccaa]">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </PopupCards>

        {/* Desktop: 4 wide direction cards in 2x2 with PopupCards 3D stand-up entrance */}
        <PopupCards
          order="center"
          bounce={0.8}
          angle={106}
          dim={0.5}
          className="relative hidden md:grid md:grid-cols-2 lg:gap-7 gap-6"
        >
          <FloorGlow />
          {SERVICE_CATEGORIES.map((cat) => {
            const minPrice = Math.min(...cat.items.map((item) => item.price));
            const stats: ReadingStat[] = [
              {
                value: `от ${minPrice.toLocaleString("ru-RU")} ₽`,
                label: "Цена",
              },
              {
                value: String(cat.items.length),
                label: "Услуг",
              },
              {
                value: "5.0 ★",
                label: "Яндекс Карты",
                restOnly: true,
              },
            ];

            return (
              <div key={cat.id} className="w-full">
                <ReadingMorphCard
                  title={cat.title}
                  author={DIRECTION_EYEBROWS[cat.id] ?? cat.shortTitle}
                  synopsis={DIRECTION_DESCRIPTIONS[cat.id] ?? cat.subtitle}
                  stats={stats}
                  scenes={
                    DIRECTION_SCENES[cat.id] ?? [
                      { src: "/images/hair-art.jpg", alt: cat.title },
                    ]
                  }
                  resumeLabel="Прайс-лист"
                  onResume={() => {
                    window.dispatchEvent(
                      new CustomEvent("nika:navigate", {
                        detail: { href: `/directions/${cat.id}` },
                      })
                    );
                  }}
                  width="100%"
                  height="520px"
                  fontHref={null}
                />
              </div>
            );
          })}
        </PopupCards>
      </div>
    </section>
  );
}
