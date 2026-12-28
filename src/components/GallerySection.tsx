"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Plus, X } from "lucide-react";
import { GALLERY_WORKS } from "@/data/salon";

const categories = new Map([
  ["Волосы", "hair"],
  ["Ногти", "nails"],
  ["Косметология", "cosmetology"],
  ["Брови", "brows"],
]);
const filters = ["Все", ...categories.keys()];
const nails = [34, 36, 38, 40, 42, 43, 45].map((suffix, i) => ({
  id: "nail" + suffix,
  category: "Ногти",
  title: [
    "Жемчужный блеск",
    "Френч",
    "Бордо",
    "Нежный розовый",
    "Розовый глянец",
    "Натуральный нюд",
    "Синий с блёстками",
  ][i],
  image: `/images/IMAGE 2026-12-27 20_14_${suffix}.jpg`,
}));
const fallbackPhotos: Record<string, { image: string; title: string }> = {
  w1: { image: "/images/hair-art.jpg", title: "Мягкие волны" },
  w2: { image: "/images/nails-art.jpg", title: "Маникюр в нюдовых тонах" },
  w3: { image: "/images/cosmetology-art.jpg", title: "Линия бровей" },
  w4: { image: "/images/cosmetology-art.jpg", title: "Уход за лицом" },
};

export function GallerySection({
  onChoose,
}: {
  onChoose: (category: string) => void;
}) {
  const [filter, setFilter] = useState("Все");
  const [selectedId, setSelectedId] = useState("");
  const [failed, setFailed] = useState<string[]>([]);
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef(0);
  const photos = GALLERY_WORKS.flatMap((work) => {
    if (!failed.includes(work.id)) return [work];
    const replacement = fallbackPhotos[work.id];
    if (!replacement || (work.id === "w3" && filter === "Все")) return [];
    return [{ ...work, ...replacement }];
  });
  const visible = [...photos, ...nails].filter(
    (w) => filter === "Все" || w.category === filter,
  );
  const index = Math.max(
    0,
    visible.findIndex((w) => w.id === selectedId),
  );
  const selected = visible[index];
  function step(delta: number) {
    setSelectedId(
      visible[(index + delta + visible.length) % visible.length].id,
    );
  }
  function photo(work: typeof selected, large = false) {
    return (
      <Image
        fill
        src={work.image}
        onError={
          work.image.startsWith("/")
            ? undefined
            : () =>
                setFailed((ids) =>
                  ids.includes(work.id) ? ids : [...ids, work.id],
                )
        }
        alt={work.title}
        className={
          large
            ? "object-contain"
            : "object-cover transition-transform duration-700 group-hover:scale-105"
        }
      />
    );
  }
  return (
    <section id="works" className="frame py-20 md:py-32">
      <div className="flex flex-wrap justify-between items-end gap-7 mb-10">
        <h2>Галерея</h2>
        <div className="flex flex-wrap gap-x-5 gap-y-3">
          {filters.map((f) => (
            <button
              key={f}
              aria-pressed={filter === f}
              className="pb-1 text-sm border-b border-transparent aria-pressed:border-current"
              onClick={() => {
                setFilter(f);
                setExpanded(false);
                setSelectedId("");
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-7">
        {(expanded ? visible : visible.slice(0, 6)).map((work) => (
          <figure key={work.id} className="relative">
            <button
              className="group relative block w-full aspect-[4/5] overflow-hidden bg-[var(--surface-sand)]"
              onClick={() => {
                setSelectedId(work.id);
                dialog.current?.showModal();
              }}
            >
              {photo(work)}
              <Plus
                className="absolute right-3 top-3 text-white bg-black/30 rounded-full p-2"
                size={35}
              />
            </button>
            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-[#1d302b]/95 to-transparent px-3 pb-4 pt-12 md:px-6 md:pb-6 font-display text-lg md:text-3xl text-[#f6f1e9] leading-tight">
              {work.title}
            </figcaption>
          </figure>
        ))}
      </div>
      {visible.length > 6 && (
        <button
          className="block mx-auto mt-10 lg:mt-20 border-b py-1 text-sm"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Свернуть галерею" : "Показать ещё"}
        </button>
      )}
      <dialog
        ref={dialog}
        className="viewer"
        aria-label="Просмотр фотографий"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
      >
        <div className="flex items-center justify-between mb-4">
          <span aria-live="polite">
            {index + 1} / {visible.length} · {selected.title}
          </span>
          <button aria-label="Закрыть" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        <div
          className="relative h-[64svh]"
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const x = touch.current - e.changedTouches[0].clientX;
            if (Math.abs(x) > 45) step(Math.sign(x));
          }}
        >
          {photo(selected, true)}
        </div>
        <div className="flex items-center justify-between mt-4">
          <button
            aria-label="Назад"
            disabled={visible.length === 1}
            onClick={() => step(-1)}
          >
            <ArrowLeft />
          </button>
          <button
            className="underline underline-offset-4"
            onClick={() => {
              dialog.current?.close();
              const id = categories.get(selected.category);
              if (id) onChoose(id);
            }}
          >
            Услуги и цены
          </button>
          <button
            aria-label="Вперёд"
            disabled={visible.length === 1}
            onClick={() => step(1)}
          >
            <ArrowRight />
          </button>
        </div>
      </dialog>
    </section>
  );
}
