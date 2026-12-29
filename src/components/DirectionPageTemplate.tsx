"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import {
  SALON_INFO,
  SERVICE_CATEGORIES,
  ServiceCategory,
  ServiceItem,
} from "@/data/salon";
import { cn } from "@/lib/utils";
import { BlurReveal } from "@/components/ui/blur-reveal";
import { FlutedGlassBg } from "@/components/ui/fluted-glass-bg";

const DIRECTION_IMAGES: Record<string, string> = {
  hair: "/images/hair-art.jpg",
  nails: "/images/nails-art.jpg",
  cosmetology: "/images/cosmetology-art.jpg",
  brows: "/images/brows.jpg",
};

const NAV_LINKS = [
  ["/#directions", "Направления"],
  ["/directions/hair", "Прайс-лист"],
  ["/gallery", "Галерея"],
  ["/#reviews", "Отзывы"],
  ["/contacts", "Контакты"],
];

const TIME_SLOTS = [
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
];

function getUpcomingDays(count = 8) {
  const days: { value: string; weekday: string; dayNum: string; month: string }[] = [];
  const weekdayFmt = new Intl.DateTimeFormat("ru-RU", { weekday: "short" });
  const monthFmt = new Intl.DateTimeFormat("ru-RU", { month: "short" });
  const now = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    days.push({
      value: d.toISOString().slice(0, 10),
      weekday: i === 0 ? "Сегодня" : i === 1 ? "Завтра" : weekdayFmt.format(d),
      dayNum: String(d.getDate()),
      month: monthFmt.format(d),
    });
  }
  return days;
}

function pluralizeServices(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return `${count} услуга`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${count} услуги`;
  }
  return `${count} услуг`;
}

export function DirectionPageTemplate({
  category,
}: {
  category: ServiceCategory;
}) {
  const [filter, setFilter] = useState<"all" | "popular">("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // In-page Gorilla Glass booking modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalService, setModalService] = useState<ServiceItem>(category.items[0]);
  const days = useMemo(() => getUpcomingDays(8), []);
  const [date, setDate] = useState(days[1]?.value ?? days[0].value);
  const [time, setTime] = useState("14:00");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!modalOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onEsc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onEsc);
    };
  }, [modalOpen]);

  function openBookingModal(service: ServiceItem) {
    setModalService(service);
    setSubmitted(false);
    setError(null);
    setModalOpen(true);
  }

  const selectedDayObj = days.find((d) => d.value === date) ?? days[0];
  const messengerMessage = `Здравствуйте! Хочу записаться в салон «Ника»:\nУслуга: ${modalService.name} (${modalService.priceLabel})\nДата: ${selectedDayObj.dayNum} ${selectedDayObj.month}, ${time}\nИмя: ${name || "Не указано"}\nТелефон: ${phone || "Не указан"}${comment ? `\nКомментарий: ${comment}` : ""}`;
  const whatsappUrl = `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(messengerMessage)}`;
  const telegramUrl = `https://t.me/${SALON_INFO.telegramUsername}?text=${encodeURIComponent(messengerMessage)}`;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!name.trim() || phone.trim().length < 7) {
      setError("Укажите ваше имя и корректный номер телефона.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: category.title,
          service: modalService.name,
          priceLabel: modalService.priceLabel,
          duration: modalService.duration,
          date,
          time,
          name: name.trim(),
          phone: phone.trim(),
          comment: comment.trim(),
        }),
      });
      if (!res.ok) throw new Error("fail");
      setSubmitted(true);
    } catch {
      setError("Не удалось отправить заявку. Попробуйте снова или напишите в мессенджер.");
    } finally {
      setSubmitting(false);
    }
  }

  const popularCount = category.items.filter((i) => i.popular).length;
  const visibleItems =
    filter === "popular"
      ? category.items.filter((i) => i.popular)
      : category.items;

  const minPrice = Math.min(...category.items.map((i) => i.price));
  const heroImg = DIRECTION_IMAGES[category.id] ?? "/images/hair-art.jpg";
  const otherDirections = SERVICE_CATEGORIES.filter((c) => c.id !== category.id);

  return (
    <div className="relative min-h-screen bg-transparent text-[#FAF4E9]">
      <FlutedGlassBg />
      <div className="relative z-10">
      {/* Sticky Top Header: Wordmark left, Navigation center, Phone + CTA right */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-[#e5ccaa]/14 bg-[#0f1c17]/72 backdrop-blur-xl">
        <div className="wrap flex items-center justify-between py-3.5 gap-4">
          <Link href="/" className="shrink-0 leading-none">
            <span className="font-display text-3xl sm:text-[34px] font-semibold tracking-[-0.025em] text-[#FAF4E9] block">
              Ника
            </span>
            <small className="block font-serif italic text-[13px] tracking-[0.16em] text-[#e5ccaa] mt-0.5">
              Салон красоты
            </small>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-[15.5px] font-medium text-[#FAF4E9]/90">
            {NAV_LINKS.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className="relative py-1 transition-colors hover:text-[#e5ccaa]"
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${SALON_INFO.phoneRaw}`}
              className="hidden md:inline-flex items-center gap-1.5 text-sm font-medium text-[#FAF4E9]/85 hover:text-[#e5ccaa] transition-colors"
            >
              <Phone className="h-4 w-4" />
              {SALON_INFO.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => openBookingModal(category.items[0])}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-[#e5ccaa] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#14221d] transition-colors hover:bg-[#eed9be]"
            >
              <span>Записаться</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Editorial Direction Hero with neutral dark scrim (no green cast) */}
      <section
        className="relative overflow-hidden text-[#FAF4E9] pt-44 pb-28 md:pt-52 md:pb-40 border-b border-[#e5ccaa]/18"
        style={{
          backgroundImage: `linear-gradient(108deg, rgba(12, 14, 13, 0.68) 0%, rgba(16, 18, 17, 0.52) 52%, rgba(16, 18, 17, 0.28) 100%), url("${heroImg}")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="wrap relative z-10 max-w-5xl text-center">
          <p className="text-sm font-medium tracking-[0.22em] uppercase text-[var(--accent-gold)] mb-5">
            Направление студии «Ника» · {SALON_INFO.metro[0]}
          </p>

          <BlurReveal
            as="h1"
            speedReveal={1.8}
            speedSegment={0.65}
            className="font-display text-5xl sm:text-7xl md:text-8xl leading-[1.0] font-medium text-[#FAF4E9]"
          >
            {category.title}
          </BlurReveal>

          <p className="mt-6 mx-auto max-w-2xl text-lg sm:text-2xl text-[#FAF4E9]/90 leading-relaxed">
            {category.subtitle}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm sm:text-base">
            <span className="rounded-full border border-[#e5ccaa]/35 bg-[#121916]/65 px-7 py-3 font-medium backdrop-blur-md">
              Стоимость от {minPrice.toLocaleString("ru-RU")} ₽
            </span>
            <span className="rounded-full border border-[#e5ccaa]/35 bg-[#121916]/65 px-7 py-3 font-medium backdrop-blur-md">
              {SALON_INFO.hours}
            </span>
          </div>
        </div>
      </section>

      {/* Main Price List Area */}
      <main className="wrap py-10 md:py-14">
        {/* Level 1: Direction Switcher Pills */}
        <div
          aria-label="Переключение направлений"
          className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 pb-8 border-b border-[#FAF4E9]/14"
        >
          {SERVICE_CATEGORIES.map((cat) => {
            const isActive = cat.id === category.id;
            return (
              <Link
                key={cat.id}
                href={`/directions/${cat.id}`}
                className={cn(
                  "rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.08em] transition-all",
                  isActive
                    ? "border-2 border-[#e5ccaa] bg-[#e5ccaa] text-[#14221d]"
                    : "border border-[#FAF4E9]/22 bg-white/[0.04] text-[#FAF4E9]/90 hover:border-[#e5ccaa]/70 hover:bg-white/[0.1]"
                )}
              >
                {cat.shortTitle}
              </Link>
            );
          })}
        </div>

        {/* Level 2: Clean Underlined Sub-Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={cn(
                "cursor-pointer pb-2 text-sm sm:text-base font-medium transition-colors border-b-2",
                filter === "all"
                  ? "border-[#e5ccaa] text-[#FAF4E9]"
                  : "border-transparent text-[#FAF4E9]/60 hover:text-[#FAF4E9]"
              )}
            >
              Все услуги ({category.items.length})
            </button>
            {popularCount > 0 && (
              <button
                type="button"
                onClick={() => setFilter("popular")}
                className={cn(
                  "cursor-pointer pb-2 text-sm sm:text-base font-medium transition-colors border-b-2 inline-flex items-center gap-1.5",
                  filter === "popular"
                    ? "border-[#e5ccaa] text-[#FAF4E9]"
                    : "border-transparent text-[#FAF4E9]/60 hover:text-[#FAF4E9]"
                )}
              >
                <Sparkles className="h-3.5 w-3.5 text-[#e5ccaa]" />
                Популярные ({popularCount})
              </button>
            )}
          </div>

          <p className="text-xs sm:text-sm text-[#FAF4E9]/60">
            Нажмите на услугу, чтобы увидеть подробности
          </p>
        </div>

        {/* Two-Column Editorial Price Table */}
        <div className="mt-6">
          <div className="hidden sm:grid sm:grid-cols-12 pb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#e5ccaa]/75 border-b border-[#FAF4E9]/16">
            <div className="col-span-6">Услуга</div>
            <div className="col-span-2 text-right">Длительность</div>
            <div className="col-span-2 text-right">Стоимость</div>
            <div className="col-span-2 text-right">Запись</div>
          </div>

          <div className="divide-y divide-[#FAF4E9]/12 border-b border-[#FAF4E9]/16">
            {visibleItems.map((item) => {
              const isOpen = expandedId === item.id;
              return (
                <div key={item.id} className="py-4 sm:py-5">
                  <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="cursor-pointer sm:col-span-6 text-left flex items-start justify-between sm:justify-start gap-3 group"
                    >
                      <div>
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <span className="text-base sm:text-lg font-medium text-[#FAF4E9] group-hover:text-[#e5ccaa] transition-colors">
                            {item.name}
                          </span>
                          {item.popular && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#e5ccaa]/15 border border-[#e5ccaa]/30 px-2.5 py-0.5 text-[11px] font-medium text-[#e5ccaa]">
                              <Sparkles className="h-3 w-3" />
                              Хит
                            </span>
                          )}
                        </div>
                      </div>
                      {item.description && (
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 mt-1.5 shrink-0 text-[#FAF4E9]/55 transition-transform duration-200",
                            isOpen && "rotate-180"
                          )}
                        />
                      )}
                    </button>

                    <div className="sm:col-span-2 flex items-center justify-between sm:justify-end gap-4">
                      <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#FAF4E9]/65">
                        <Clock className="h-3.5 w-3.5" />
                        {item.duration}
                      </span>
                      <span className="sm:hidden font-display text-2xl font-medium text-[#FAF4E9]">
                        {item.priceLabel}
                      </span>
                    </div>

                    <div className="hidden sm:block sm:col-span-2 text-right font-display text-2xl font-medium text-[#FAF4E9]">
                      {item.priceLabel}
                    </div>

                    <div className="sm:col-span-2 flex justify-start sm:justify-end">
                      <button
                        type="button"
                        onClick={() => openBookingModal(item)}
                        className="cursor-pointer inline-flex items-center gap-1 rounded-full border border-[#e5ccaa]/35 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-[#FAF4E9] transition-all hover:bg-[#e5ccaa] hover:border-[#e5ccaa] hover:text-[#14221d]"
                      >
                        <span>Выбрать</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <div className="mt-4 rounded-2xl border border-[#e5ccaa]/18 bg-[#162721]/78 p-4 sm:p-5 text-sm text-[#FAF4E9]/85 leading-relaxed">
                      {item.description
                        ? item.description
                        : `Процедура «${item.name}» в студии «Ника» (${SALON_INFO.addressDetail}). Ориентировочная длительность — ${item.duration}.`}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Dark Sage CTA Block (explicit dark gradient for sharp contrast!) */}
        <section
          className="mt-14 rounded-3xl p-8 sm:p-12 text-center shadow-xl border border-[#20382F]/20"
          style={{
            background:
              "linear-gradient(125deg, #21372f 0%, #2d443b 48%, #1d2f28 100%)",
          }}
        >
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#e5ccaa] mb-3">
            Онлайн-запись без предоплаты
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#FAF4E9]">
            Готовы записаться?
          </h2>
          <p className="mt-3 mx-auto max-w-lg text-sm sm:text-base text-[#FAF4E9]/85">
            {SALON_INFO.address}, {SALON_INFO.addressDetail}. Работаем ежедневно
            с 10:00 до 21:00.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => openBookingModal(category.items[0])}
              className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-[#e5ccaa] px-7 py-3.5 text-sm font-semibold text-[#1c2c27] transition-colors hover:bg-[#eed9be]"
            >
              <span>Выбрать время визита</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <a
              href={`tel:${SALON_INFO.phoneRaw}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#FAF4E9]/35 bg-white/10 px-6 py-3.5 text-sm font-semibold text-[#FAF4E9] transition-colors hover:bg-white/20"
            >
              <Phone className="h-4 w-4" />
              {SALON_INFO.phoneDisplay}
            </a>
          </div>
        </section>

        {/* Other Directions Cross-Links in richer dark beige (#cbb08c) with bold readable text */}
        <section className="mt-14 pb-8">
          <h3 className="font-display text-2xl sm:text-3xl text-[#FAF4E9] mb-6">
            Другие направления студии
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {otherDirections.map((dir) => (
              <Link
                key={dir.id}
                href={`/directions/${dir.id}`}
                className="group flex items-center justify-between rounded-2xl border border-[#b89b74] bg-[#cbb08c] p-6 transition-all hover:bg-[#d6bc98] hover:shadow-xl"
              >
                <div>
                  <p className="font-display text-[28px] leading-tight font-semibold text-[#13201b]">
                    {dir.title}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[#13201b]/85">
                    {pluralizeServices(dir.items.length)} · от{" "}
                    {Math.min(...dir.items.map((i) => i.price)).toLocaleString(
                      "ru-RU"
                    )}{" "}
                    ₽
                  </p>
                </div>
                <ArrowUpRight className="h-6 w-6 shrink-0 stroke-[2.2] text-[#13201b] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            ))}
          </div>
        </section>
      </main>

      {/* In-Page Gorilla Glass Booking Modal Overlay */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            key="booking-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#101d18]/55 backdrop-blur-md overflow-y-auto"
          >
            <motion.div
              key="booking-modal-panel"
              initial={{ opacity: 0, y: 22, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-popover relative w-full max-w-[360px] sm:max-w-xl rounded-2xl sm:rounded-[28px] p-4 sm:p-8 text-[#FAF4E9] my-auto"
              role="dialog"
              aria-modal="true"
              aria-label={`Онлайн-запись: ${modalService.name}`}
            >
              <button
                type="button"
                aria-label="Закрыть окно записи"
                onClick={() => setModalOpen(false)}
                className="cursor-pointer absolute right-3.5 top-3.5 sm:right-5 sm:top-5 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#FAF4E9] transition-colors hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>

              {submitted ? (
                <div className="py-6 text-center space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#e5ccaa]/20 text-[#e5ccaa] flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-3xl sm:text-4xl font-normal">
                    Заявка принята!
                  </h3>
                  <p className="text-sm text-[#FAF4E9]/85 max-w-sm mx-auto leading-relaxed">
                    Администратор студии «Ника» свяжется с вами для подтверждения
                    записи на «{modalService.name}» ({selectedDayObj.dayNum}{" "}
                    {selectedDayObj.month}, {time}).
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#FAF4E9] px-5 py-2.5 text-sm font-medium text-[#1c2c27] hover:bg-white transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      WhatsApp
                    </a>
                    <a
                      href={telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#e5ccaa] px-5 py-2.5 text-sm font-medium text-[#1c2c27] hover:bg-[#eed9be] transition-colors"
                    >
                      <Send className="w-4 h-4" />
                      Telegram
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-5">
                  <div className="pr-8 sm:pr-10">
                    <p className="text-[10px] sm:text-xs font-medium uppercase tracking-[0.18em] text-[#e5ccaa] mb-0.5 sm:mb-1">
                      {category.title}
                    </p>
                    <h3 className="font-display text-xl sm:text-3xl leading-tight text-[#FAF4E9]">
                      {modalService.name}
                    </h3>
                    <div className="mt-1.5 sm:mt-2 flex flex-wrap items-center gap-2.5 sm:gap-3 text-xs sm:text-sm text-[#FAF4E9]/75">
                      <span className="font-medium text-[#e5ccaa]">
                        {modalService.priceLabel}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {modalService.duration}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        Предоплата 0 ₽
                      </span>
                    </div>
                  </div>

                  <div>
                    <p className="text-[10.5px] sm:text-xs font-medium uppercase tracking-[0.14em] text-[#e5ccaa] mb-1.5 sm:mb-2">
                      Дата и время
                    </p>
                    <div className="flex gap-1.5 sm:gap-2 overflow-x-auto pb-1">
                      {days.map((d) => {
                        const active = d.value === date;
                        return (
                          <button
                            key={d.value}
                            type="button"
                            onClick={() => setDate(d.value)}
                            className={cn(
                              "cursor-pointer shrink-0 min-w-[50px] sm:min-w-[66px] rounded-xl border px-2 sm:px-2.5 py-1.5 sm:py-2 text-center transition-colors",
                              active
                                ? "bg-[#FAF4E9] text-[#1c2c27] border-[#FAF4E9]"
                                : "bg-white/[0.06] text-[#FAF4E9]/85 border-white/15 hover:bg-white/[0.12]"
                            )}
                          >
                            <div className="text-[9.5px] sm:text-[10px] opacity-75 capitalize">
                              {d.weekday}
                            </div>
                            <div className="font-display text-lg sm:text-xl leading-none my-0.5">
                              {d.dayNum}
                            </div>
                            <div className="text-[9.5px] sm:text-[10px] opacity-75">{d.month}</div>
                          </button>
                        );
                      })}
                    </div>
                    <div className="mt-2 grid grid-cols-4 sm:grid-cols-6 gap-1.5">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTime(slot)}
                          className={cn(
                            "cursor-pointer py-1 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-medium border transition-colors",
                            time === slot
                              ? "bg-[#e5ccaa] text-[#1c2c27] border-[#e5ccaa]"
                              : "bg-white/[0.06] text-[#FAF4E9]/85 border-white/15 hover:bg-white/[0.12]"
                          )}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Ваше имя"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl bg-white/[0.08] border border-white/20 px-3.5 sm:px-4 py-2.5 sm:py-3 text-sm text-[#FAF4E9] placeholder:text-[#FAF4E9]/45 focus:outline-none focus:border-[#e5ccaa]"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="+7 (999) 123-45-67"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl bg-white/[0.08] border border-white/20 px-3.5 sm:px-4 py-2.5 sm:py-3 text-sm text-[#FAF4E9] placeholder:text-[#FAF4E9]/45 focus:outline-none focus:border-[#e5ccaa]"
                    />
                  </div>

                  <input
                    type="text"
                    placeholder="Комментарий или пожелание (необязательно)"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full rounded-xl bg-white/[0.08] border border-white/20 px-3.5 sm:px-4 py-2.5 sm:py-3 text-sm text-[#FAF4E9] placeholder:text-[#FAF4E9]/45 focus:outline-none focus:border-[#e5ccaa]"
                  />

                  {error && (
                    <p className="text-xs text-rose-200 bg-rose-950/60 border border-rose-400/30 rounded-xl px-3.5 py-2">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="cursor-pointer w-full rounded-full bg-[#e5ccaa] py-2.5 sm:py-3.5 text-sm sm:text-base font-semibold text-[#1c2c27] transition-colors hover:bg-[#eed9be] disabled:opacity-60"
                  >
                    {submitting ? "Отправляем..." : "Подтвердить запись"}
                  </button>

                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] py-2.5 text-xs font-medium text-[#FAF4E9] hover:bg-white/[0.12] transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>
                    <a
                      href={telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] py-2.5 text-xs font-medium text-[#FAF4E9] hover:bg-white/[0.12] transition-colors"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Telegram
                    </a>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </div>
  );
}
