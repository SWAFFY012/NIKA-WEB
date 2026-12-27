"use client";

import { WORKS } from "@/data/salon";
import { PhotoReel } from "./PhotoReel";
import { ArrowUpRight } from "lucide-react";

export function GallerySection({
  onSelectCategory,
}: {
  onSelectCategory: (id: string) => void;
}) {
  return (
    <section id="works" className="shell split">
      <div>
        <p className="eyebrow">Работы мастеров</p>
        <h2 className="display">
          Маникюр
          <br />
          <i>в деталях</i>
        </h2>
        <button
          className="gallery-link"
          onClick={() => onSelectCategory("nails")}
        >
          Выбрать маникюр <ArrowUpRight size={18} />
        </button>
      </div>
      <PhotoReel photos={WORKS} />
    </section>
  );
}
