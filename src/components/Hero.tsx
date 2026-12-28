"use client";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { SALON_INFO as salon } from "@/data/salon";

const links = [
  ["benefits", "Преимущества"],
  ["services", "Услуги"],
  ["about", "О нас"],
  ["works", "Работы"],
  ["reviews", "Отзывы"],
  ["contacts", "Контакты"],
];
export function Hero({ onBookClick }: { onBookClick: () => void }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const update = () => setSolid(window.scrollY > 40);
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", close);
    };
  }, []);
  return (
    <>
      <header className={"topbar " + (solid || open ? "solid" : "")}>
        <div className="wrap">
          <a href="#hero" className="wordmark" onClick={() => setOpen(false)}>
            Ника<small>Салон красоты</small>
          </a>
          <nav className={open ? "shown" : ""}>
            {links.map(([id, text]) => (
              <a key={id} href={"#" + id} onClick={() => setOpen(false)}>
                {text}
              </a>
            ))}
          </nav>
          <a className="pill call" href={"tel:" + salon.phoneRaw}>
            <Phone size={16} />
            {salon.phoneDisplay}
          </a>
          <button
            aria-expanded={open}
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu size={30} />}
          </button>
        </div>
      </header>
      <section id="hero">
        <div className="wrap">
          <h1>
            Красота,<em>которая вдохновляет</em>
          </h1>
          <p>
            «Ника» — камерная студия красоты в Москве у метро «Пионерская».
            Стрижки, окрашивание, маникюр, педикюр, уход за лицом и бровями.
          </p>
          <div className="actions">
            <button className="pill" onClick={onBookClick}>
              Записаться
            </button>
            <a className="pill outline-link" href="#services">
              Наши услуги
            </a>
          </div>
          <a className="rating-link" href={salon.yandexMapsUrl}>
            <span aria-hidden>
              <i />
              <i />
              <i />
            </span>
            <span>
              <b>{salon.rating}</b> · {salon.reviewsCount}
            </span>
          </a>
        </div>
        <a href="#benefits" className="down">
          Прокрутите вниз
        </a>
      </section>
    </>
  );
}
