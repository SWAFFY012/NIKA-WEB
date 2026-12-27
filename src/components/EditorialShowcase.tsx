"use client";

import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import { SERVICE_CATEGORIES } from "@/data/salon";

gsap.registerPlugin(ScrollTrigger);

export function EditorialShowcase({
  onSelectCategory,
}: {
  onSelectCategory: (id: string) => void;
}) {
  const [active, setActive] = useState(SERVICE_CATEGORIES[0]);
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.from(".menu-row", {
          y: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: { trigger: ".menu-row", start: "top 95%", once: true },
        });
        gsap.fromTo(
          ".direction-photo",
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              scrub: 0.6,
              start: "top bottom",
              end: "bottom top",
            },
          },
        );
      },
      root,
    );
    return () => mm.revert();
  }, []);
  return (
    <section id="directions" ref={root} className="shell split">
      <div className="direction-photo">
        <Image
          key={active.image}
          src={active.image}
          alt=""
          fill
          className="object-cover"
        />
      </div>
      <div>
        <p className="eyebrow">Салон «Ника»</p>
        <h2 className="display">Направления</h2>
        {SERVICE_CATEGORIES.map((cat, i) => (
          <button
            key={cat.id}
            className="menu-row"
            onFocus={() => setActive(cat)}
            onMouseEnter={() => setActive(cat)}
            onClick={() => onSelectCategory(cat.id)}
          >
            <small>0{i + 1}</small>
            {cat.title}
            <ArrowUpRight strokeWidth={1.25} />
          </button>
        ))}
      </div>
    </section>
  );
}
