"use client";

import Image from "next/image";
import { useRef, useState, useLayoutEffect } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Frame = { image: string; title: string };
const number = (n: number) => String(n).padStart(2, "0");

export function PhotoReel({
  photos,
  hero = false,
}: {
  photos: Frame[];
  hero?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const previous = useRef(0);
  const direction = useRef(1);
  const start = useRef<number | null>(null);
  useLayoutEffect(() => {
    if (hero) return;
    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const reveal = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top 92%",
            once: true,
          },
        });
        reveal
          .from(".reel-window", {
            clipPath: "inset(12% 32% 12% 32% round 50%)",
            duration: 1.15,
            ease: "power3.inOut",
          })
          .from(
            ".thumbs button",
            { opacity: 0, y: 24, stagger: 0.06, duration: 0.5 },
            0.45,
          );
        const observer = new ResizeObserver(() => ScrollTrigger.refresh());
        const prices = document.getElementById("prices");
        if (prices) observer.observe(prices);
        return () => observer.disconnect();
      },
      root,
    );
    return () => media.revert();
  }, [hero]);

  function show(next: number) {
    direction.current = next > index ? 1 : -1;
    setIndex((next + photos.length) % photos.length);
  }

  useLayoutEffect(() => {
    const last = previous.current;
    previous.current = index;
    if (
      last === index ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const ctx = gsap.context(() => {
      const frames = root.current!.querySelectorAll<HTMLElement>(".reel-frame");
      const incoming = frames[index],
        outgoing = frames[last];
      const sign = direction.current;
      const edge = sign > 0 ? 100 : 0;
      const clip = (top: number, bottom: number) =>
        `polygon(${top}% 0, ${edge}% 0, ${edge}% 100%, ${bottom}% 100%)`;
      gsap
        .timeline({ defaults: { duration: 1.05, ease: "power3.inOut" } })
        .set(outgoing, { visibility: "visible", zIndex: 1 })
        .set(incoming, { zIndex: 2 })
        .fromTo(
          incoming,
          { clipPath: clip(edge, edge + sign * 24) },
          { clipPath: clip(100 - edge - sign * 24, 100 - edge) },
          0,
        )
        .from(
          incoming.querySelector("img"),
          { xPercent: sign * 17, scale: 1.24 },
          0,
        )
        .to(outgoing, { xPercent: -sign * 13, scale: 1.08 }, 0)
        .from(
          ".reel-name",
          { yPercent: 110, duration: 0.65, ease: "power3.out" },
          0.3,
        )
        .set(outgoing, { visibility: "hidden" });
    }, root);
    return () => ctx.revert();
  }, [index]);

  return (
    <div
      ref={root}
      className={hero ? "reel portrait" : "reel album"}
      role="region"
      aria-label={hero ? "Фотографии направлений" : "Галерея маникюра"}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") show(index + 1);
        if (e.key === "ArrowLeft") show(index - 1);
      }}
    >
      <div
        className="reel-window"
        onTouchStart={(e) => (start.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (start.current === null) return;
          const dx = start.current - e.changedTouches[0].clientX;
          if (Math.abs(dx) > 45) show(index + Math.sign(dx));
          start.current = null;
        }}
      >
        {photos.map((photo, i) => (
          <div
            className="reel-frame"
            key={photo.image}
            aria-hidden={i !== index}
          >
            <Image
              src={photo.image}
              alt={photo.title}
              fill
              preload={hero && i === 0}
              loading={hero && i !== 0 ? "eager" : undefined}
              draggable={false}
              className="object-cover"
            />
          </div>
        ))}
      </div>
      <div className="reel-bar">
        <button aria-label="Предыдущее фото" onClick={() => show(index - 1)}>
          <ArrowLeft size={20} />
        </button>
        <div aria-live="polite" className="overflow-hidden">
          <div className="reel-name">
            {hero ? (
              <>
                {number(index + 1)} <span className="reel-line" />{" "}
                {number(photos.length)}
              </>
            ) : (
              photos[index].title
            )}
          </div>
        </div>
        <button aria-label="Следующее фото" onClick={() => show(index + 1)}>
          <ArrowRight size={20} />
        </button>
      </div>
      {!hero && (
        <div className="thumbs">
          {photos.map((photo, i) => (
            <button
              key={photo.image}
              aria-label={photo.title}
              aria-pressed={i === index}
              onClick={() => show(i)}
            >
              <Image src={photo.image} alt="" fill className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
