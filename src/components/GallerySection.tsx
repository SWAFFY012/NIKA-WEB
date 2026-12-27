"use client";

import { useState } from "react";
import { GALLERY_WORKS } from "@/data/salon";
import { cn } from "@/lib/utils";

const FILTERS = ["Все", "Волосы", "Ногти", "Косметология", "Брови"];

export function GallerySection() {
  const [filter, setFilter] = useState("Все");

  const visible =
    filter === "Все"
      ? GALLERY_WORKS
      : GALLERY_WORKS.filter((w) => w.category === filter);

  return (
    <section id="works" className="py-20 md:py-28 bg-[var(--surface-cream)]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-medium text-[var(--ink-muted)] mb-2">
              Портфолио
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.03] text-[var(--ink-primary)] font-normal">
              Эстетика в деталях
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={cn(
                  "cursor-pointer px-4 py-2 rounded-full text-sm font-medium transition-colors border",
                  filter === f
                    ? "bg-[var(--surface-espresso)] text-[#F6F1E9] border-[var(--surface-espresso)]"
                    : "bg-transparent text-[var(--ink-primary)] border-[var(--border-hairline)] hover:bg-[var(--surface-sand)]"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((work) => (
            <figure
              key={work.id}
              className="group relative overflow-hidden rounded-3xl bg-[var(--surface-sand)] aspect-[4/5]"
            >
              <img
                src={work.image}
                alt={work.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface-espresso)]/80 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
              <figcaption className="absolute bottom-0 inset-x-0 p-6 text-[#F6F1E9]">
                <span className="inline-block text-xs text-[var(--accent-gold)] mb-1">
                  {work.category}
                </span>
                <p className="font-display text-2xl font-normal leading-snug">
                  {work.title}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
