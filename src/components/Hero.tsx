"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Star,
} from "lucide-react";
import { MARQUEE_ITEMS, SALON_INFO } from "@/data/salon";

const slides = [
  ["hair", "Укладка волос"],
  ["cosmetology", "Уход за лицом"],
  ["nails", "Маникюр"],
];

export function Hero({ onBookClick }: { onBookClick: () => void }) {
  const [index, setIndex] = useState(0);
  const start = useRef(0);
  function step(delta: number) {
    setIndex((i) => (i + delta + slides.length) % slides.length);
  }

  return (
    <section className="cover" aria-label="Салон красоты Ника">
      <div
        className="portrait"
        onTouchStart={(e) => (start.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const distance = start.current - e.changedTouches[0].clientX;
          if (Math.abs(distance) > 55) step(Math.sign(distance));
        }}
      >
        {slides.map(([id, label], i) => (
          <Image
            key={id}
            fill
            src={`/images/${id}-art.jpg`}
            alt={label}
            aria-hidden={i !== index}
            className={index === i ? "current" : ""}
            loading={i === 0 ? "eager" : "lazy"}
            fetchPriority={i === 0 ? "high" : "auto"}
          />
        ))}
      </div>
      <div className="frame coverBody">
        <a href="#contacts" className="location">
          <MapPin size={16} /> Москва, м. Пионерская
        </a>
        <h1 className="font-display">
          Красота
          <br />
          <em>в деталях</em>
        </h1>
        <p>
          Камерный салон красоты на Кастанаевской.
          <br />
          Стрижки, окрашивание, маникюр и уход за лицом.
        </p>
        <div className="coverActions">
          <button onClick={onBookClick}>
            Записаться онлайн <ArrowUpRight size={19} />
          </button>
          <a href="#prices">
            Услуги и цены <ArrowDown size={16} />
          </a>
        </div>
      </div>
      <div className="frame coverFoot">
        <div className="facts">
          <a href={SALON_INFO.yandexMapsUrl}>
            <Star size={15} fill="currentColor" />
            {SALON_INFO.rating} на Яндекс Картах
          </a>
          <span>{SALON_INFO.hours}</span>
        </div>
        <div
          className="pager"
          role="group"
          aria-label="Фотографии"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
        >
          <span aria-live="polite">
            0{index + 1}
            <i />
            03<span className="sr-only">{slides[index][1]}</span>
          </span>
          <button aria-label="Предыдущее фото" onClick={() => step(-1)}>
            <ArrowLeft />
          </button>
          <button aria-label="Следующее фото" onClick={() => step(1)}>
            <ArrowRight />
          </button>
        </div>
      </div>
      <div className="ribbon marquee-group">
        <div className="animate-marquee-left">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} aria-hidden={i >= MARQUEE_ITEMS.length}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
