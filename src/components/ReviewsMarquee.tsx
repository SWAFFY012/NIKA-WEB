"use client";

import { useState } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { REVIEWS, ReviewItem, SALON_INFO } from "@/data/salon";
import { BlurReveal } from "@/components/ui/blur-reveal";
import { Reveal } from "@/components/ui/reveal";

function ReviewCard({ review }: { review: ReviewItem }) {
  return (
    <article className="w-[310px] sm:w-[360px] shrink-0 rounded-3xl border border-[#e5ccaa]/45 p-6 flex flex-col justify-between gap-4 shadow-[0_14px_34px_-14px_rgba(4,10,8,0.45)]">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-0.5 text-[#c07135]">
            {Array.from({ length: review.rating }).map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-current" />
            ))}
          </div>
          <span className="text-xs font-medium text-[#5c4a38]/80">{review.date}</span>
        </div>
        <p className="text-sm text-[#1c2b24] leading-relaxed font-medium">
          «{review.text}»
        </p>
      </div>

      <div className="pt-3 border-t border-[#1c2b24]/12 flex items-center justify-between gap-2">
        <span className="text-sm font-semibold text-[#162620]">
          {review.author}
        </span>
        <span className="text-xs font-medium text-[#7c5331] truncate max-w-[175px]">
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
      <div
        className="wrap flex flex-col md:flex-row md:items-end justify-between gap-6"
        style={{ marginBottom: 56 }}
      >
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

      {/* 3-row independent marquee: rows 1 & 3 move left→right, row 2 moves right→left */}
      <div className="relative flex flex-col gap-5">
        {rows.map((row) => (
          <div
            key={row.id}
            className="review-row relative w-full overflow-hidden"
            data-paused={pausedRow === row.id ? "true" : "false"}
            onMouseEnter={() => setPausedRow(row.id)}
            onMouseLeave={() => setPausedRow((prev) => (prev === row.id ? null : prev))}
            onTouchStart={() => setPausedRow(row.id)}
            onTouchEnd={() => setPausedRow((prev) => (prev === row.id ? null : prev))}
            onTouchCancel={() => setPausedRow((prev) => (prev === row.id ? null : prev))}
          >
            <div className={`${row.directionClass} flex gap-5 pr-5`}>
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
