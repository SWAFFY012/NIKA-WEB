"use client";

import { useState } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { REVIEWS, ReviewItem, SALON_INFO } from "@/data/salon";
import { BlurReveal } from "@/components/ui/blur-reveal";
import { Reveal } from "@/components/ui/reveal";

function ReviewCard({ review }: { review: ReviewItem }) {
  return (
    <article className="w-[46vw] min-w-[162px] max-w-[198px] sm:w-[360px] sm:max-w-none shrink-0 rounded-2xl sm:rounded-3xl border border-[#e5ccaa]/45 p-3 sm:p-6 flex flex-col justify-between gap-2.5 sm:gap-4 shadow-[0_14px_34px_-14px_rgba(4,10,8,0.45)]">
      <div>
        <div className="flex items-center justify-between gap-1.5 mb-2 sm:mb-3">
          <div className="flex items-center gap-0.5 text-[#c07135]">
            {Array.from({ length: review.rating }).map((_, i) => (
              <Star key={i} className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 fill-current" />
            ))}
          </div>
          <span className="text-[10px] sm:text-xs font-medium text-[#5c4a38]/80 truncate">{review.date}</span>
        </div>
        <p className="text-[11.5px] sm:text-sm text-[#1c2b24] leading-[1.4] sm:leading-relaxed font-medium line-clamp-4 sm:line-clamp-none">
          «{review.text}»
        </p>
      </div>

      <div className="pt-2 sm:pt-3 border-t border-[#1c2b24]/12 flex items-center justify-between gap-1.5">
        <span className="text-[11px] sm:text-sm font-semibold text-[#162620] truncate">
          {review.author}
        </span>
        <span className="text-[10px] sm:text-xs font-medium text-[#7c5331] truncate max-w-[82px] sm:max-w-[175px]">
          {review.service}
        </span>
      </div>
    </article>
  );
}

export function ReviewsMarquee() {
  const [pausedRow, setPausedRow] = useState<number | null>(null);

  // Build 3 balanced rows across all reviews
  const row1 = REVIEWS.filter((_, idx) => idx % 3 === 0);
  const row2 = REVIEWS.filter((_, idx) => idx % 3 === 1);
  const row3 = REVIEWS.filter((_, idx) => idx % 3 === 2);

  // Repeat items enough so track overflows cleanly on ultrawide monitors
  const rows: {
    id: number;
    items: ReviewItem[];
    directionClass: "review-track-right" | "review-track-left";
  }[] = [
    {
      id: 0,
      items: [...row1, ...row1, ...row1, ...row1],
      directionClass: "review-track-right", // left → right
    },
    {
      id: 1,
      items: [...row2, ...row2, ...row2, ...row2],
      directionClass: "review-track-left", // right → left
    },
    {
      id: 2,
      items: [...row3, ...row3, ...row3, ...row3],
      directionClass: "review-track-right", // left → right
    },
  ];

  return (
    <section
      id="reviews"
      className="section-cream block-space overflow-hidden"
    >
      <div className="wrap flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-7 md:mb-14">
        <div>
          <Reveal delay={0} y={16}>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--ink-muted)] mb-3">
              {SALON_INFO.reviewsCount}
            </p>
          </Reveal>
          <BlurReveal
            as="h2"
            inView
            speedReveal={1.8}
            speedSegment={0.65}
            className="font-display text-[clamp(36px,4.8vw,62px)] leading-[1.04] text-[var(--ink-primary)] font-semibold tracking-[-0.02em]"
          >
            Нам доверяют красоту
          </BlurReveal>
        </div>

        <Reveal delay={0.18} y={18}>
          <a
            href={SALON_INFO.yandexMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-[#e5ccaa]/28 bg-white/[0.06] backdrop-blur-md px-6 py-3 text-sm font-semibold text-[#FAF4E9] hover:bg-white/[0.14] transition-colors"
          >
            <span>Все отзывы на Яндекс Картах · {SALON_INFO.rating}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </Reveal>
      </div>

      {/* 2 rows on mobile (opposite directions), 3 rows on desktop */}
      <div className="relative flex flex-col gap-3 sm:gap-5">
        {rows.map((row) => (
          <div
            key={row.id}
            className={`review-row relative w-full overflow-hidden ${row.id === 2 ? "hidden md:block" : ""}`}
            data-paused={pausedRow === row.id ? "true" : "false"}
            onMouseEnter={() => setPausedRow(row.id)}
            onMouseLeave={() => setPausedRow((prev) => (prev === row.id ? null : prev))}
            onTouchStart={() => setPausedRow(row.id)}
            onTouchEnd={() => setPausedRow((prev) => (prev === row.id ? null : prev))}
            onTouchCancel={() => setPausedRow((prev) => (prev === row.id ? null : prev))}
          >
            <div className={`${row.directionClass} flex gap-3 sm:gap-5 pr-3 sm:pr-5`}>
              {row.items.map((r, i) => (
                <ReviewCard key={`row-${row.id}-${r.id}-${i}`} review={r} />
              ))}
            </div>
          </div>
        ))}

        {/* Soft edge fades blending into dark sage canvas */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#0f1c17] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#0f1c17] to-transparent z-10" />
      </div>
    </section>
  );
}
