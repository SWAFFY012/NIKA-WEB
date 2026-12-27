"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SHOWCASE_DIRECTIONS } from "@/data/salon";
import { cn } from "@/lib/utils";

export function EditorialShowcase({
  onSelectCategory,
}: {
  onSelectCategory: (categoryId: string) => void;
}) {
  const [activeId, setActiveId] = useState<string>(SHOWCASE_DIRECTIONS[0].id);

  return (
    <section
      id="directions"
      className="py-20 md:py-28 bg-[var(--surface-cream)]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[var(--ink-muted)] mb-2">
              Направления студии
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.03] text-[var(--ink-primary)] font-normal">
              Все бьюти-ритуалы в одном пространстве
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[var(--ink-muted)] max-w-sm leading-relaxed">
            Наведите или нажмите на направление, чтобы раскрыть детали и перейти
            к прайсу.
          </p>
        </div>

        {/* 21st.dev Editorial 4-Column Interactive Showcase */}
        <div className="grid grid-cols-1 md:flex gap-3.5 md:h-[520px]">
          {SHOWCASE_DIRECTIONS.map((dir) => {
            const isActive = activeId === dir.id;
            return (
              <div
                key={dir.id}
                onMouseEnter={() => setActiveId(dir.id)}
                onClick={() => setActiveId(dir.id)}
                className={cn(
                  "group relative overflow-hidden rounded-3xl cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] min-h-[260px] md:min-h-0",
                  isActive ? "md:flex-[2.4]" : "md:flex-1"
                )}
              >
                <img
                  src={dir.image}
                  alt={dir.labelBottom}
                  className={cn(
                    "absolute inset-0 w-full h-full object-cover transition-transform duration-700",
                    isActive ? "scale-105" : "scale-100"
                  )}
                />
                <div
                  className={cn(
                    "absolute inset-0 transition-opacity duration-500",
                    isActive
                      ? "bg-gradient-to-t from-[var(--surface-espresso)]/90 via-[var(--surface-espresso)]/35 to-transparent"
                      : "bg-gradient-to-t from-[var(--surface-espresso)]/80 via-[var(--surface-espresso)]/45 to-[var(--surface-espresso)]/25"
                  )}
                />

                <div className="relative z-10 h-full p-6 sm:p-7 flex flex-col justify-between text-[#F6F1E9]">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xl text-[var(--accent-gold)]">
                      {dir.labelTop}
                    </span>
                    <span className="text-xs font-medium px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20">
                      {dir.priceFrom}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-3xl sm:text-4xl font-normal leading-tight">
                      {dir.labelBottom}
                    </h3>

                    <div
                      className={cn(
                        "overflow-hidden transition-all duration-500",
                        isActive
                          ? "max-h-44 opacity-100 mt-3"
                          : "max-h-0 md:opacity-0"
                      )}
                    >
                      <p className="text-sm text-[#F6F1E9]/85 leading-relaxed max-w-md">
                        {dir.description}
                      </p>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectCategory(dir.id);
                        }}
                        className="mt-4 cursor-pointer inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-gold)] hover:text-white transition-colors"
                      >
                        <span>Открыть прайс направления</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
