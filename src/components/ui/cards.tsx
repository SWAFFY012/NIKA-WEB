"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CardItem {
  id: string | number;
  title: string;
  subtitle: string;
  imageUrl: string;
  href?: string;
  priceFrom?: string;
  countLabel?: string;
}

export interface HoverRevealCardsProps {
  items: CardItem[];
  className?: string;
  cardClassName?: string;
  animateOnLoad?: boolean;
}

const HoverRevealCards: React.FC<HoverRevealCardsProps> = ({
  items,
  className,
  cardClassName,
  animateOnLoad = true,
}) => {
  const listRef = useRef<HTMLDivElement>(null);
  const playedRef = useRef(false);

  useEffect(() => {
    if (!animateOnLoad || !listRef.current || playedRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const cards = listRef.current.querySelectorAll<HTMLElement>(
      "[data-direction-card]"
    );
    if (!cards.length) return;

    if (prefersReducedMotion) {
      playedRef.current = true;
      gsap.set(cards, { opacity: 1, scale: 1 });
      return;
    }

    // Start smaller until the cards reach viewport & heading reveals
    gsap.set(cards, { opacity: 0, scale: 0.65, transformOrigin: "center center" });

    let timerId: number | null = null;
    const play = () => {
      if (playedRef.current) return;
      playedRef.current = true;

      // Clear ~0.55s delay after section heading reveals so user always sees the spring pop
      const waitMs = 550;

      timerId = window.setTimeout(() => {
        gsap.to(cards, {
          opacity: 1,
          duration: 0.7,
          ease: "power2.out",
          overwrite: false,
        });

        gsap.to(cards, {
          scale: 1,
          duration: 0.7,
          ease: "back.out(1.9)",
          overwrite: false,
          clearProps: "transform",
        });
      }, waitMs);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          play();
          observer.disconnect();
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -12% 0px" }
    );

    observer.observe(listRef.current);

    return () => {
      observer.disconnect();
      if (timerId !== null) window.clearTimeout(timerId);
    };
  }, [animateOnLoad]);

  return (
    <div
      ref={listRef}
      role="list"
      className={cn(
        "directions-grid grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4",
        className
      )}
    >
      {items.map((item) => {
        const cardInner = (
          <>
            <div className="absolute inset-0 bg-gradient-to-t from-[#162822]/90 via-[#162822]/32 to-transparent transition-opacity duration-500" />

            <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 text-[#F6F1E9]">
              {item.priceFrom ? (
                <span className="rounded-full border border-[#F6F1E9]/25 bg-[#1D322B]/55 px-3.5 py-1.5 text-xs font-medium tracking-wide backdrop-blur-md">
                  {item.priceFrom}
                </span>
              ) : (
                <span />
              )}
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F6F1E9]/35 bg-[#1D322B]/40 text-[#F6F1E9] backdrop-blur-md transition-all duration-300 group-hover/card:bg-[#E5CCAA] group-hover/card:border-[#E5CCAA] group-hover/card:text-[#1D322B]">
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5" />
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 p-7 text-[#FAF6EE]">
              <p className="text-xs font-medium tracking-[0.15em] uppercase text-[#E5CCAA]">
                {item.subtitle}
              </p>
              <h3 className="mt-2 font-display text-3xl sm:text-[34px] leading-[1.06] font-medium text-[#FAF6EE]">
                {item.title}
              </h3>
              {item.countLabel && (
                <p className="mt-3 text-xs sm:text-[13px] text-[#FAF6EE]/80">
                  {item.countLabel}
                </p>
              )}
            </div>
          </>
        );

        const sharedClasses = cn(
          "group/card relative block aspect-[3/4] min-h-[420px] lg:min-h-[460px] w-full cursor-pointer overflow-hidden rounded-[28px] bg-cover bg-center shadow-lg transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "border border-[#20382F]/15",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5CCAA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F1E9]",
          cardClassName
        );

        return item.href ? (
          <Link
            key={item.id}
            href={item.href}
            role="listitem"
            data-direction-card
            aria-label={`${item.title} — ${item.subtitle}`}
            className={sharedClasses}
            style={{ backgroundImage: `url(${item.imageUrl})` }}
          >
            {cardInner}
          </Link>
        ) : (
          <div
            key={item.id}
            role="listitem"
            data-direction-card
            aria-label={`${item.title}, ${item.subtitle}`}
            tabIndex={0}
            className={sharedClasses}
            style={{ backgroundImage: `url(${item.imageUrl})` }}
          >
            {cardInner}
          </div>
        );
      })}
    </div>
  );
};

export default HoverRevealCards;
