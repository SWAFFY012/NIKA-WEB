"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, Phone, Sparkles, X } from "lucide-react";
import { SALON_INFO as salon } from "@/data/salon";
import { Reveal } from "@/components/ui/reveal";

const links = [
  ["/#directions", "Направления"],
  ["/directions/hair", "Прайс-лист"],
  ["/gallery", "Галерея"],
  ["/#reviews", "Отзывы"],
  ["/contacts", "Контакты"],
];

const HERO_POINTS = [
  {
    lead: "7 дней в неделю, 10:00–21:00",
    detail: "рядом с м. «Пионерская», ТЦ «Давыдково», 1 этаж",
  },
  {
    lead: "Услуги в четыре руки",
    detail: "маникюр и педикюр одновременно за один визит",
  },
  {
    lead: "4 направления для всей семьи",
    detail: "волосы, ногтевой сервис, косметология, брови и ресницы",
  },
  {
    lead: `${salon.rating} на Яндекс Картах · 120+ отзывов`,
    detail: "открытый прайс и длительность видны до записи",
  },
];

export function Hero({ onBookClick }: { onBookClick: () => void }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mqDesktop = window.matchMedia("(min-width: 701px)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setIsDesktop(mqDesktop.matches);
      setReducedMotion(mqMotion.matches);
    };
    sync();
    mqDesktop.addEventListener("change", sync);
    mqMotion.addEventListener("change", sync);
    return () => {
      mqDesktop.removeEventListener("change", sync);
      mqMotion.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    let lastY = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      setSolid(y > 48);
      if (y <= 60) {
        setHidden(false);
      } else if (y < lastY - 6) {
        // Scrolling UP -> hide header smoothly
        setHidden(true);
      } else if (y > lastY + 6) {
        // Scrolling DOWN -> show frosted Gorilla Glass header
        setHidden(false);
      }
      lastY = y;
    };
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", close);
    };
  }, []);

  return (
    <>
      <header
        className={
          "topbar " +
          (solid || open ? "solid " : "") +
          (hidden && !open ? "topbar-hidden" : "")
        }
      >
        <div className="wrap">
          <Link href="/" className="wordmark" onClick={() => setOpen(false)}>
            Ника<small>Салон красоты</small>
          </Link>
          <nav className={open ? "shown" : ""}>
            {links.map(([href, text]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)}>
                {text}
              </Link>
            ))}
          </nav>
          <a className="pill call" href={"tel:" + salon.phoneRaw}>
            <Phone size={16} />
            {salon.phoneDisplay}
          </a>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={26} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      <section id="hero">
        {!reducedMotion && isDesktop === true ? (
          <>
            {/* Seamless looping background (Clip 2: miniature Santas working on face) */}
            <video
              className="hero-video"
              aria-hidden="true"
              muted
              autoPlay
              loop
              playsInline
              preload="auto"
              poster="/video/nika-desktop.jpg"
              src="/video/nika-loop-desktop.mp4"
            />
            {/* Intro clip plays once then crossfades smoothly into the loop */}
            <video
              className="hero-video"
              aria-hidden="true"
              muted
              autoPlay
              playsInline
              preload="auto"
              poster="/video/nika-desktop.jpg"
              src="/video/nika-intro-desktop.mp4"
              onEnded={() => setIntroDone(true)}
              onError={() => setIntroDone(true)}
              style={{
                opacity: introDone ? 0 : 1,
                transition: "opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1)",
                pointerEvents: "none",
              }}
            />
          </>
        ) : !reducedMotion && isDesktop === false ? (
          <video
            className="hero-video"
            aria-hidden="true"
            muted
            autoPlay
            loop
            playsInline
            poster="/video/nika-mobile.jpg"
            src="/video/nika-mobile.mp4"
          />
        ) : null}
        <div className="wrap hero-inner">
          <Reveal inView={false} delay={0.15} duration={0.85} y={18}>
            <span className="hero-eyebrow">
              Камерная студия красоты · м. Пионерская
            </span>
          </Reveal>

          <Reveal inView={false} delay={0.28} duration={0.95} y={28} as="h1">
            Красота,
            <span className="hero-accent">которая вдохновляет</span>
          </Reveal>

          <ul className="hero-points" aria-label="Преимущества студии Ника">
            {HERO_POINTS.map((point, idx) => (
              <Reveal
                key={point.lead}
                as="li"
                inView={false}
                delay={0.44 + idx * 0.08}
                duration={0.85}
                y={18}
                className="hero-point"
              >
                <span className="hero-point-mark" aria-hidden="true">
                  <Sparkles size={15} strokeWidth={1.8} />
                </span>
                <span>
                  <strong>{point.lead}</strong> — {point.detail}
                </span>
              </Reveal>
            ))}
          </ul>

          <Reveal
            inView={false}
            delay={0.78}
            duration={0.85}
            y={20}
            className="actions"
          >
            <button type="button" className="btn-book-static" onClick={onBookClick}>
              <span>Записаться онлайн</span>
              <ArrowUpRight className="btn-arrow" size={18} strokeWidth={2} />
            </button>
            <a className="btn-outline-static" href="#directions">
              Наши направления
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
