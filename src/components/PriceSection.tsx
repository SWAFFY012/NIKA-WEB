"use client";

import Image from "next/image";
import { ArrowUpRight, Clock, Sparkles } from "lucide-react";
import { SERVICE_CATEGORIES, ServiceItem } from "@/data/salon";
import { cn } from "@/lib/utils";
import { BlurReveal } from "@/components/ui/blur-reveal";

export function PriceSection({
  activeCategoryId,
  onCategoryChange,
  onPickService,
}: {
  activeCategoryId: string;
  onCategoryChange: (id: string) => void;
  onPickService: (categoryId: string, service: ServiceItem) => void;
}) {
  const activeCategory =
    SERVICE_CATEGORIES.find((c) => c.id === activeCategoryId) ??
    SERVICE_CATEGORIES[0];

  return (
    <section
      id="prices"
      className="py-20 md:py-28 bg-[var(--surface-espresso)] text-[#F6F1E9]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-medium text-[var(--accent-gold)] mb-2">
              Меню салона
            </p>
            <BlurReveal
              as="h2"
              inView
              speedReveal={1.8}
              speedSegment={0.65}
              className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.03] font-normal"
            >
              Услуги и цены
            </BlurReveal>
          </div>

          {/* Category filter pills with live counts */}
          <div className="flex flex-wrap gap-2">
            {SERVICE_CATEGORIES.map((cat) => {
              const active = cat.id === activeCategory.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onCategoryChange(cat.id)}
                  className={cn(
                    "cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-200 border",
                    active
                      ? "bg-[#F6F1E9] text-[var(--ink-primary)] border-[#F6F1E9]"
                      : "bg-white/5 text-[#F6F1E9]/80 border-white/15 hover:bg-white/10",
                  )}
                >
                  <span>{cat.shortTitle}</span>
                  <span
                    className={cn(
                      "text-xs px-1.5 py-0.5 rounded-full",
                      active
                        ? "bg-[var(--ink-primary)]/10 text-[var(--ink-primary)]"
                        : "bg-white/10 text-[var(--accent-gold)]",
                    )}
                  >
                    {cat.items.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left preview card */}
          <div className="lg:col-span-4 rounded-3xl overflow-hidden bg-white/5 border border-white/10">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                fill
                src={`/images/${activeCategory.id === "brows" ? "cosmetology" : activeCategory.id}-art.jpg`}
                alt={activeCategory.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="font-display text-3xl font-normal">
                {activeCategory.title}
              </h3>
              <p className="mt-2 text-sm text-[#F6F1E9]/70 leading-relaxed">
                {activeCategory.subtitle}
              </p>
              <p className="mt-4 text-xs text-[#F6F1E9]/50">
                Нажмите «Выбрать», чтобы перейти к записи на эту услугу.
              </p>
            </div>
          </div>

          {/* Right price matrix */}
          <div className="lg:col-span-8 divide-y divide-white/10 border-y border-white/10">
            {activeCategory.items.map((item) => (
              <div
                key={item.id}
                className="group py-4 sm:py-5 flex flex-col md:flex-row md:items-center justify-between gap-3 transition-colors hover:bg-white/[0.03] px-3 -mx-3 rounded-xl"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h4 className="text-base sm:text-lg font-medium text-[#F6F1E9]">
                      {item.name}
                    </h4>
                    {item.popular && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[var(--accent-gold)]/15 text-[var(--accent-gold)] border border-[var(--accent-gold)]/30">
                        <Sparkles className="w-3 h-3" />
                        Хит
                      </span>
                    )}
                  </div>
                  {item.description && (
                    <p className="mt-1 text-sm text-[#F6F1E9]/60">
                      {item.description}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-5 shrink-0">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#F6F1E9]/55">
                    <Clock className="w-3.5 h-3.5" />
                    {item.duration}
                  </span>

                  <span className="font-display text-2xl text-[var(--accent-gold)] min-w-[96px] text-right">
                    {item.priceLabel}
                  </span>

                  <button
                    type="button"
                    onClick={() => onPickService(activeCategory.id, item)}
                    className="cursor-pointer inline-flex items-center gap-1 text-xs font-medium px-3.5 py-2 rounded-full border border-white/20 text-[#F6F1E9] hover:bg-[#F6F1E9] hover:text-[var(--ink-primary)] transition-colors"
                  >
                    <span>Выбрать</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
