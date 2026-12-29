"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  TileTransition,
  type TileTransitionHandle,
} from "@/components/ui/tile-transition";

const ROUTE_LABELS: Record<string, string> = {
  "/": "Ника",
  "/gallery": "Галерея",
  "/contacts": "Контакты",
  "/directions/hair": "Парикмахерский зал",
  "/directions/nails": "Ногтевой сервис",
  "/directions/cosmetology": "Косметология",
  "/directions/brows": "Брови и уход",
};

export function PageTransitionOverlay() {
  const router = useRouter();
  const pathname = usePathname();
  const pathnameRef = useRef(pathname);
  const tilesRef = useRef<TileTransitionHandle>(null);
  const resolveSwapRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    pathnameRef.current = pathname;
    if (resolveSwapRef.current) {
      resolveSwapRef.current();
      resolveSwapRef.current = null;
    }
  }, [pathname]);

  useEffect(() => {
    const triggerNavigate = (fullHref: string, nextPath: string, x: number, y: number) => {
      const label = ROUTE_LABELS[nextPath] ?? "Ника";
      if (!tilesRef.current) {
        router.push(fullHref);
        return;
      }

      void tilesRef.current.run(
        () =>
          new Promise<void>((resolve) => {
            resolveSwapRef.current = resolve;
            router.push(fullHref);
            // Safety fallback in case route swap completes before effect or is cached
            setTimeout(() => {
              if (resolveSwapRef.current === resolve) {
                resolveSwapRef.current = null;
                resolve();
              }
            }, 420);
          }),
        { x, y, label }
      );
    };

    const onCustomNavigate = (ev: Event) => {
      const detail = (ev as CustomEvent<{ href: string; x?: number; y?: number }>).detail;
      if (!detail?.href) return;
      const nextPath = detail.href.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
      const currentPath = pathnameRef.current.replace(/\/+$/, "") || "/";
      if (nextPath === currentPath) return;
      triggerNavigate(
        detail.href,
        nextPath,
        detail.x ?? window.innerWidth / 2,
        detail.y ?? window.innerHeight / 2
      );
    };

    function onDocumentClick(e: MouseEvent) {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const target = e.target as Element | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;

      const rawHref = anchor.getAttribute("href");
      if (
        !rawHref ||
        rawHref.startsWith("#") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:") ||
        rawHref.startsWith("javascript:") ||
        anchor.hasAttribute("download") ||
        (anchor.target && anchor.target !== "_self")
      ) {
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;

      const currentPath = pathnameRef.current.replace(/\/+$/, "") || "/";
      const nextPath = url.pathname.replace(/\/+$/, "") || "/";
      if (nextPath === currentPath) return;

      e.preventDefault();
      e.stopPropagation();

      triggerNavigate(
        `${url.pathname}${url.search}${url.hash}`,
        nextPath,
        e.clientX || window.innerWidth / 2,
        e.clientY || window.innerHeight / 2
      );
    }

    document.addEventListener("click", onDocumentClick, true);
    window.addEventListener("nika:navigate", onCustomNavigate);
    return () => {
      document.removeEventListener("click", onDocumentClick, true);
      window.removeEventListener("nika:navigate", onCustomNavigate);
    };
  }, [router]);

  return (
    <TileTransition
      ref={tilesRef}
      tiles={12}
      duration={460}
      color="#ebd0b3"
      labelColor="#14241e"
    />
  );
}
