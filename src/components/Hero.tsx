"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, MapPin, Star } from "lucide-react";
import { PHOTOS, SALON_INFO } from "@/data/salon";
import { PhotoReel } from "./PhotoReel";

gsap.registerPlugin(ScrollTrigger);

export function Hero({ onBookClick }: { onBookClick: () => void }) {
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap
          .timeline({ defaults: { ease: "power3.out", duration: 1.15 } })
          .from(".hero-copy h1 span", { yPercent: 110, stagger: 0.11 })
          .from(
            ".portrait .reel-window",
            { clipPath: "inset(100% 0 0 0)", ease: "power3.inOut" },
            0,
          )
          .from(
            ".portrait .reel-frame:first-child img",
            { scale: 1.25, duration: 1.6 },
            0,
          )
          .from(
            ".hero-detail",
            { opacity: 0, y: 18, stagger: 0.09, duration: 0.8 },
            0.32,
          )
          .from(
            ".sprig path",
            { strokeDasharray: 1, strokeDashoffset: 1, stagger: 0.045 },
            0.55,
          );
        gsap.to(".portrait", {
          yPercent: 9,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      },
      root,
    );
    return () => mm.revert();
  }, []);
  return (
    <section ref={root} className="hero sage">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-detail">Москва · м. Пионерская</p>
          <h1 className="font-display" aria-label="Салон красоты Ника">
            <b>
              <span>Салон</span>
            </b>
            <b>
              <span>красоты</span>
            </b>
          </h1>
          <p className="hero-detail intro">
            Стрижки и окрашивание, маникюр, педикюр,
            <br className="hidden sm:block" /> макияж и оформление бровей в
            «Нике».
          </p>
          <div className="hero-detail actions">
            <button onClick={onBookClick}>
              Записаться онлайн <ArrowUpRight size={19} />
            </button>
            <a href="#prices">Услуги и цены</a>
          </div>
        </div>
        <div className="plate">
          <PhotoReel photos={PHOTOS} hero />
          <svg
            className="sprig"
            viewBox="0 0 180 250"
            fill="none"
            stroke="currentColor"
            aria-hidden="true"
          >
            {[
              "M23 244Q85 167 129 35",
              "M46 212Q12 176 20 123Q43 150 46 212",
              "M45 211Q32 162 20 123",
              "M58 192Q91 150 153 153Q113 184 58 192",
              "M58 192Q110 164 153 153",
              "M84 144Q54 101 65 58Q90 93 84 144",
              "M84 144L65 58",
              "M97 112Q129 69 174 72Q149 99 97 112",
              "M97 112L174 72",
              "M118 66Q113 24 147 4Q142 37 118 66",
            ].map((d) => (
              <path key={d} d={d} pathLength="1" />
            ))}
          </svg>
        </div>
        <div className="hero-detail hero-info">
          <a href={SALON_INFO.yandexMapsUrl}>
            <Star size={15} fill="currentColor" /> {SALON_INFO.rating} на Яндекс
            Картах
          </a>
          <a href="#contacts">
            <MapPin size={16} />
            Кастанаевская, 54к3
          </a>
        </div>
      </div>
    </section>
  );
}
