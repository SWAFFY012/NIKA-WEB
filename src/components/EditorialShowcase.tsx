"use client";
import { useState } from "react";
import {
  Scissors,
  CalendarDays,
  Clock,
  Heart,
  MapPin,
  Star,
  Sparkles,
  Check,
} from "lucide-react";
import { SALON_INFO as salon, SERVICE_CATEGORIES } from "@/data/salon";
const features = [
  [
    Clock,
    "В четыре руки",
    "Два мастера делают маникюр и педикюр одновременно.",
  ],
  [
    Scissors,
    "Для всей семьи",
    "Женские, мужские и детские стрижки в одном салоне.",
  ],
  [Sparkles, "Уход за лицом", "Комбинированная чистка и деликатный пилинг."],
  [
    Heart,
    "Внимание к деталям",
    "От оформления чёлки до подбора формы и оттенка бровей.",
  ],
  [
    MapPin,
    "Рядом с метро",
    "ТЦ «Давыдково» у станции «Пионерская», первый этаж.",
  ],
  [
    CalendarDays,
    "Без выходных",
    "Принимаем каждый день с 10 утра до 9 вечера.",
  ],
  [
    Star,
    "Открытый прайс",
    "Цена и длительность каждой услуги видны до записи.",
  ],
] as const;
const photos = ["hair-art", "nails-art", "cosmetology-art", "brows"];
export function EditorialShowcase({
  onSelectCategory,
}: {
  onSelectCategory: (id: string) => void;
}) {
  const [active, setActive] = useState("");
  return (
    <>
      <section id="benefits" className="block-space">
        <div className="wrap">
          <h2 className="headline">
            Почему выбирают <em>«Нику»</em>
          </h2>
          <p className="intro">
            Можно прийти на стрижку всей семьёй или успеть сделать маникюр и
            педикюр за один визит.
          </p>
          <div className="tiles">
            {features.map(([Icon, title, body]) => (
              <article key={title}>
                <Icon />
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
            <article>
              <h3>Когда вам удобно?</h3>
              <p>Выберите услугу, день и время визита.</p>
              <a className="pill" href="#booking">
                Записаться
              </a>
            </article>
          </div>
        </div>
      </section>
      <section id="services" className="wrap block-space">
        <h2 className="headline">
          Забота, которую <em>хочется</em> повторить
        </h2>
        <p className="intro">
          Нажмите на карточку, чтобы узнать стоимость и перейти к прайсу.
        </p>
        <div className="tiles">
          {SERVICE_CATEGORIES.map((cat, i) =>
            active === cat.id ? (
              <div className="backside" key={cat.id}>
                <button aria-label="Назад" onClick={() => setActive("")}>
                  ←
                </button>
                <em>
                  от{" "}
                  {Math.min(...cat.items.map((x) => x.price)).toLocaleString(
                    "ru-RU",
                  )}{" "}
                  ₽
                </em>
                <h3>{cat.shortTitle}</h3>
                <p>{cat.subtitle}</p>
                <button
                  className="pill"
                  onClick={() => onSelectCategory(cat.id)}
                >
                  Услуги и цены
                </button>
              </div>
            ) : (
              <button
                key={cat.id}
                className="cover-card"
                style={{
                  backgroundImage:
                    'linear-gradient(transparent 40%,#18170fd9),url("/images/' +
                    photos[i] +
                    '.jpg")',
                }}
                onClick={() => setActive(cat.id)}
              >
                {cat.shortTitle}
                <span>→</span>
              </button>
            ),
          )}
        </div>
      </section>
    </>
  );
}
export function About() {
  return (
    <>
      <div className="numbers">
        <div className="wrap tiles">
          {[
            [salon.rating, "на Яндекс Картах"],
            ["120+", "отзывов"],
            ["4", "направления"],
            ["7", "дней в неделю"],
          ].map(([n, t]) => (
            <div key={t}>
              <strong>{n}</strong>
              {t}
            </div>
          ))}
        </div>
      </div>
      <section id="about" className="block-space">
        <div className="wrap">
          <div>
            <h2 className="headline">
              Студия красоты <em>«Ника»</em>
            </h2>
            <p>
              {salon.address}. Мы на первом этаже ТЦ «Давыдково», в павильонах 8
              и 11.
            </p>
            {[
              "Стрижки, укладки и окрашивание",
              "Маникюр и педикюр в четыре руки",
              "Косметология, брови и ресницы",
            ].map((x) => (
              <div key={x}>
                <Check size={24} />
                {x}
              </div>
            ))}
            <a href="#booking" className="pill">
              Записаться
            </a>
          </div>
          <div className="studio-photo">
            <aside>
              ✦<br />
              {salon.hours}
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
