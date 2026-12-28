"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SHOWCASE_DIRECTIONS } from "@/data/salon";

export function EditorialShowcase({
  onSelectCategory,
}: {
  onSelectCategory: (id: string) => void;
}) {
  const [active, setActive] = useState(0);
  return (
    <section id="directions" className="frame directory">
      <div className="study">
        {SHOWCASE_DIRECTIONS.map(({ id, labelBottom }, i) => (
          <Image
            fill
            key={id}
            alt={labelBottom}
            aria-hidden={active !== i}
            src={
              id === "brows"
                ? "/images/cosmetology-art.jpg"
                : `/images/${id}-art.jpg`
            }
            className={active === i ? "current" : ""}
          />
        ))}
      </div>
      <div>
        <h2 className="font-display">Направления</h2>
        {SHOWCASE_DIRECTIONS.map((d, i) => (
          <div className="entry" key={d.id}>
            <button
              aria-expanded={active === i}
              onClick={() => setActive(i)}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setActive(i);
              }}
            >
              <span className="font-display">{d.labelBottom}</span>
              <span>{d.priceFrom}</span>
            </button>
            {active === i && (
              <div>
                <p>{d.description}</p>
                <button onClick={() => onSelectCategory(d.id)}>
                  Смотреть цены <ArrowUpRight size={17} />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
