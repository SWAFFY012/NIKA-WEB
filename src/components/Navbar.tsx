"use client";

import { useState, useEffect } from "react";
import { Menu, Phone, X, ArrowUpRight } from "lucide-react";
import { SALON_INFO } from "@/data/salon";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "#directions", label: "Направления" },
  { href: "#prices", label: "Услуги и цены" },
  { href: "#works", label: "Работы" },
  { href: "#reviews", label: "Отзывы" },
  { href: "#contacts", label: "Контакты" },
];

export function Navbar({ onBookClick }: { onBookClick: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "py-3 bg-[var(--surface-cream)]/90 backdrop-blur-md border-b border-[var(--border-hairline)] shadow-xs"
          : "py-5 bg-transparent",
      )}
    >
      <div className="frame flex items-center justify-between gap-4">
        <a
          href="#"
          className={cn(
            "brand font-display tracking-tight font-medium transition-colors",
            scrolled ? "text-[var(--ink-primary)]" : "text-white",
          )}
        >
          Ника<small>салон красоты</small>
        </a>

        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors hover:opacity-70",
                scrolled ? "text-[var(--ink-primary)]" : "text-white/90",
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={`tel:${SALON_INFO.phoneRaw}`}
            className={cn(
              "inline-flex items-center gap-2 text-sm font-medium py-2 mr-4 transition-colors",
              scrolled
                ? "border-[var(--border-hairline)] text-[var(--ink-primary)] hover:bg-[var(--surface-sand)]"
                : "border-white/30 text-white hover:bg-white/10",
            )}
          >
            <Phone className="w-3.5 h-3.5" />
            <span>{SALON_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={onBookClick}
            className={cn(
              "cursor-pointer inline-flex items-center gap-1.5 text-sm font-medium px-5 py-2.5 rounded-full transition-all duration-200",
              scrolled
                ? "bg-[var(--surface-espresso)] text-[#F6F1E9] hover:bg-[#425e52]"
                : "bg-[#F6F1E9] text-[var(--ink-primary)] hover:bg-white",
            )}
          >
            <span>Записаться</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
          onClick={() => setMobileOpen((v) => !v)}
          className={cn(
            "lg:hidden cursor-pointer p-2 rounded-full border transition-colors",
            scrolled
              ? "border-[var(--border-hairline)] text-[var(--ink-primary)]"
              : "border-white/30 text-white",
          )}
        >
          {mobileOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden mt-3 mx-4 rounded-2xl bg-[var(--surface-cream)] border border-[var(--border-hairline)] p-5 shadow-xl">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium text-[var(--ink-primary)] py-1.5 border-b border-[var(--border-hairline)] last:border-0"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="mt-2 cursor-pointer w-full inline-flex items-center justify-center gap-2 bg-[var(--surface-espresso)] text-[#F6F1E9] py-3 rounded-full text-sm font-medium"
            >
              <span>Записаться онлайн</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
