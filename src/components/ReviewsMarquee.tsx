"use client";

import { ArrowUpRight, Star } from "lucide-react";
import { REVIEWS, ReviewItem, SALON_INFO } from "@/data/salon";

function ReviewCard({ review }: { review: ReviewItem }) {
  return (
    <article className="w-[320px] sm:w-[360px] shrink-0 rounded-2xl bg-white/80 backdrop-blur-sm border border-[var(--border-hairline)] p-6 flex flex-col justify-between gap-4">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-0.5 text-[#C5A86E]">
            {Array.from({ length: review.rating }).map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-current" />
            ))}
          </div>
          <span className="text-xs text-[var(--ink-muted)]">{review.date}</span>
        </div>
        <p className="text-sm text-[var(--ink-primary)] leading-relaxed">
          «{review.text}»
        </p>
      </div>

      <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between gap-2">
        <span className="text-sm font-semibold text-[var(--ink-primary)]">
          {review.author}
        </span>
        <span className="text-xs text-[var(--ink-muted)] truncate max-w-[180px]">
          {review.service}
        </span>
      </div>
    </article>
  );
}

export function ReviewsMarquee() {
  const firstRow = REVIEWS.slice(0, 3);
  const secondRow = REVIEWS.slice(3, 6);

  return (
    <section
      id="reviews"
      className="py-20 md:py-28 bg-[var(--surface-sand)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-sm font-medium text-[var(--ink-muted)] mb-2">
            {SALON_INFO.reviewsCount}
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.03] text-[var(--ink-primary)] font-normal">
            Нас рекомендуют соседям и подругам
          </h2>
        </div>

        <a
          href={SALON_INFO.yandexMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-[var(--border-hairline)] bg-white/70 px-5 py-3 text-sm font-medium text-[var(--ink-primary)] hover:bg-white transition-colors"
        >
          <span>Все отзывы на Яндекс Картах</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      {/* 21st.dev 2-row opposite-direction marquee with edge fade */}
      <div className="relative flex flex-col gap-4 marquee-group">
        <div className="animate-marquee-left flex gap-4">
          {[...firstRow, ...firstRow, ...firstRow, ...firstRow].map((r, i) => (
            <ReviewCard key={`r1-${i}`} review={r} />
          ))}
        </div>
        <div className="animate-marquee-right flex gap-4">
          {[...secondRow, ...secondRow, ...secondRow, ...secondRow].map(
            (r, i) => (
              <ReviewCard key={`r2-${i}`} review={r} />
            )
          )}
        </div>

        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[var(--surface-sand)] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[var(--surface-sand)] to-transparent" />
      </div>
    </section>
  );
}
