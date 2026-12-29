"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Star,
  X,
} from "lucide-react";
import { SALON_INFO, SERVICE_CATEGORIES, ServiceItem } from "@/data/salon";
import { cn } from "@/lib/utils";
import { ContactsFooter } from "@/components/ContactsFooter";
import { BlurReveal } from "@/components/ui/blur-reveal";
import { Reveal } from "@/components/ui/reveal";
import { FlutedGlassBg } from "@/components/ui/fluted-glass-bg";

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

export default function ContactsPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [categoryId, setCategoryId] = useState(SERVICE_CATEGORIES[0].id);
  const [service, setService] = useState<ServiceItem>(SERVICE_CATEGORIES[0].items[0]);
  const days = useMemo(() => getUpcomingDays(8), []);
  const [date, setDate] = useState(days[1]?.value ?? days[0].value);
  const [time, setTime] = useState("14:00");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const activeCategory =
    SERVICE_CATEGORIES.find((c) => c.id === categoryId) ?? SERVICE_CATEGORIES[0];
  const selectedDayObj = days.find((d) => d.value === date) ?? days[0];

  const telegramUrl = `https://t.me/${SALON_INFO.telegramUsername}`;
  const whatsappUrl = `https://wa.me/${SALON_INFO.whatsappNumber}`;

  const bookingMsg = `Здравствуйте! Хочу записаться в салон «Ника»:\nУслуга: ${service.name} (${service.priceLabel})\nДата: ${selectedDayObj.dayNum} ${selectedDayObj.month}, ${time}\nИмя: ${name || "Не указано"}\nТелефон: ${phone || "Не указан"}${comment ? `\nКомментарий: ${comment}` : ""}`;
  const bookingWhatsappUrl = `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(bookingMsg)}`;
  const bookingTelegramUrl = `https://t.me/${SALON_INFO.telegramUsername}?text=${encodeURIComponent(bookingMsg)}`;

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

  function openModal() {
    setSubmitted(false);
    setError(null);
    setModalOpen(true);
  }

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
          category: activeCategory.title,
          service: service.name,
          priceLabel: service.priceLabel,
          duration: service.duration,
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

  return (
    <div className="relative min-h-screen bg-transparent text-[#FAF4E9]">
      <FlutedGlassBg />
      <div className="relative z-10">
      {/* Translucent light-beige Gorilla Glass Header */}
      <header
        className="fixed inset-x-0 top-0 z-40 border-b border-[#e5ccaa]/34 backdrop-blur-xl"
        style={{ background: "rgba(229, 204, 170, 0.2)" }}
      >
        <div className="wrap flex items-center justify-between py-3.5 gap-4">
          <Link href="/" className="shrink-0 leading-none">
            <span className="font-display text-3xl sm:text-[34px] font-semibold tracking-[-0.025em] text-[#FAF4E9] block">
              Ника
            </span>
            <small className="block font-serif italic text-[13px] tracking-[0.16em] text-[#e5ccaa] mt-0.5">
              Салон красоты
            </small>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-[15.5px] font-medium text-[#FAF4E9]/95">
            {NAV_LINKS.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className={
                  href === "/contacts"
                    ? "text-[#e5ccaa] underline underline-offset-8"
                    : "transition-colors hover:text-[#e5ccaa]"
                }
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${SALON_INFO.phoneRaw}`}
              className="hidden md:inline-flex items-center gap-1.5 text-sm font-medium text-[#FAF4E9] hover:text-[#e5ccaa] transition-colors"
            >
              <Phone className="h-4 w-4" />
              {SALON_INFO.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={openModal}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-[#e5ccaa] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#14221d] transition-colors hover:bg-[#eed9be]"
            >
              <span>Записаться</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="wrap pt-32 pb-14 md:pt-36 md:pb-20">
        <div className="max-w-3xl mb-12">
          <Reveal delay={0} y={16}>
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#e5ccaa] mb-3">
              Контакты и маршрут
            </p>
          </Reveal>
          <BlurReveal
            as="h1"
            speedReveal={1.8}
            speedSegment={0.65}
            className="font-display text-5xl sm:text-6xl md:text-7xl leading-[1.02] font-medium text-[#FAF4E9]"
          >
            Ждём вас в «Нике»
          </BlurReveal>
          <Reveal delay={0.18} y={18}>
            <p className="mt-4 text-base sm:text-lg text-[#FAF4E9]/75 leading-relaxed">
              Камерная студия красоты у метро «Пионерская» и «Славянский
              бульвар». Свяжитесь удобным способом или постройте маршрут на
              карте.
            </p>
          </Reveal>
        </div>

        {/* Contact Info Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          <Reveal delay={0.08} y={20} className="glass-card rounded-[24px] p-6 sm:p-7">
            <div className="flex items-center gap-2.5 text-[#e5ccaa] mb-3">
              <Phone className="h-5 w-5" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em]">
                Телефон и мессенджеры
              </span>
            </div>
            <a
              href={`tel:${SALON_INFO.phoneRaw}`}
              className="block font-display text-3xl text-[#FAF4E9] hover:text-[#e5ccaa] transition-colors"
            >
              {SALON_INFO.phoneDisplay}
            </a>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 text-xs font-medium text-[#FAF4E9] hover:bg-white/[0.14] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#e5ccaa] px-4 py-2 text-xs font-semibold text-[#14221d] hover:bg-[#eed9be] transition-colors"
              >
                <Send className="h-3.5 w-3.5" />
                Telegram @{SALON_INFO.telegramUsername}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.14} y={20} className="glass-card rounded-[24px] p-6 sm:p-7">
            <div className="flex items-center gap-2.5 text-[#e5ccaa] mb-3">
              <MapPin className="h-5 w-5" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em]">
                Адрес
              </span>
            </div>
            <p className="text-lg font-medium text-[#FAF4E9] leading-snug">
              {SALON_INFO.address}
            </p>
            <p className="mt-1.5 text-sm text-[#FAF4E9]/70">
              {SALON_INFO.addressDetail}
            </p>
            <p className="mt-2 text-xs text-[#e5ccaa]/85">
              м. {SALON_INFO.metro.join(" / ")}
            </p>
          </Reveal>

          <Reveal delay={0.2} y={20} className="glass-card rounded-[24px] p-6 sm:p-7">
            <div className="flex items-center gap-2.5 text-[#e5ccaa] mb-3">
              <Clock className="h-5 w-5" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em]">
                Режим работы
              </span>
            </div>
            <p className="text-lg font-medium text-[#FAF4E9]">
              {SALON_INFO.hours}
            </p>
            <p className="mt-1.5 text-sm text-[#FAF4E9]/70">
              Без выходных и перерывов
            </p>
            <a
              href={SALON_INFO.yandexMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#e5ccaa] hover:underline underline-offset-4"
            >
              <span>Яндекс Карты: {SALON_INFO.rating}</span>
              <Star className="h-3.5 w-3.5 fill-current" />
              <span>· 120+ отзывов</span>
            </a>
          </Reveal>
        </div>

        {/* Full-Width Interactive Yandex Map */}
        <Reveal
          delay={0.24}
          y={22}
          className="overflow-hidden rounded-[28px] border border-[#e5ccaa]/20 bg-[#162721] shadow-2xl"
        >
          <iframe
            title="Салон красоты Ника на Яндекс Картах"
            src={SALON_INFO.yandexMapEmbedUrl}
            className="w-full h-[460px] md:h-[540px] border-0"
            loading="lazy"
            allowFullScreen
          />
        </Reveal>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={openModal}
            className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-[#e5ccaa] px-7 py-3.5 text-sm font-semibold text-[#14221d] hover:bg-[#eed9be] transition-colors"
          >
            <span>Записаться онлайн</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
          <a
            href={SALON_INFO.yandexMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#e5ccaa]/30 bg-white/[0.06] px-6 py-3.5 text-sm font-medium text-[#FAF4E9] hover:bg-white/[0.14] transition-colors"
          >
            <span>Построить маршрут в Яндекс Картах</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </main>

      <ContactsFooter onBookClick={openModal} />

      {/* In-Page Gorilla Glass Booking Modal on /contacts */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            key="contacts-booking-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0b1511]/65 backdrop-blur-md overflow-y-auto"
          >
            <motion.div
              key="contacts-booking-panel"
              initial={{ opacity: 0, y: 22, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.97 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-popover relative w-full max-w-[360px] sm:max-w-xl rounded-2xl sm:rounded-[28px] p-4 sm:p-8 text-[#FAF4E9] my-auto"
              role="dialog"
              aria-modal="true"
              aria-label="Онлайн-запись в салон Ника"
            >
              <button
                type="button"
                aria-label="Закрыть окно записи"
                onClick={() => setModalOpen(false)}
                className="cursor-pointer absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#FAF4E9] hover:bg-white/20 transition-colors"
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
                    Администратор свяжется с вами для подтверждения записи на «
                    {service.name}» ({selectedDayObj.dayNum}{" "}
                    {selectedDayObj.month}, {time}).
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={bookingWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#FAF4E9] px-5 py-2.5 text-sm font-medium text-[#14221d] hover:bg-white transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      WhatsApp
                    </a>
                    <a
                      href={bookingTelegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#e5ccaa] px-5 py-2.5 text-sm font-medium text-[#14221d] hover:bg-[#eed9be] transition-colors"
                    >
                      <Send className="w-4 h-4" />
                      Telegram
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="pr-10">
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#e5ccaa] mb-1">
                      Онлайн-запись
                    </p>
                    <h3 className="font-display text-3xl leading-tight text-[#FAF4E9]">
                      Записаться в «Нику»
                    </h3>
                  </div>

                  {/* Direction chips */}
                  <div className="flex flex-wrap gap-2">
                    {SERVICE_CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          setCategoryId(cat.id);
                          setService(cat.items[0]);
                        }}
                        className={cn(
                          "cursor-pointer px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors",
                          cat.id === activeCategory.id
                            ? "bg-[#e5ccaa] text-[#14221d] border-[#e5ccaa]"
                            : "bg-white/[0.06] text-[#FAF4E9]/85 border-white/15 hover:bg-white/[0.12]"
                        )}
                      >
                        {cat.shortTitle}
                      </button>
                    ))}
                  </div>

                  {/* Service selector */}
                  <select
                    aria-label="Выберите услугу"
                    value={service.id}
                    onChange={(e) => {
                      const found = activeCategory.items.find(
                        (i) => i.id === e.target.value
                      );
                      if (found) setService(found);
                    }}
                    className="w-full rounded-xl bg-[#162721] border border-white/20 px-4 py-3 text-sm text-[#FAF4E9] focus:outline-none focus:border-[#e5ccaa]"
                  >
                    {activeCategory.items.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name} — {item.priceLabel} ({item.duration})
                      </option>
                    ))}
                  </select>

                  {/* Date & Time */}
                  <div>
                    <div className="flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#e5ccaa] mb-2">
                      <Calendar className="h-3.5 w-3.5" />
                      Дата и время
                    </div>
                    <div className="flex gap-2 overflow-x-auto pb-1">
                      {days.map((d) => {
                        const active = d.value === date;
                        return (
                          <button
                            key={d.value}
                            type="button"
                            onClick={() => setDate(d.value)}
                            className={cn(
                              "cursor-pointer shrink-0 min-w-[64px] rounded-xl border px-2 py-1.5 text-center transition-colors",
                              active
                                ? "bg-[#e5ccaa] text-[#14221d] border-[#e5ccaa]"
                                : "bg-white/[0.06] text-[#FAF4E9]/85 border-white/15 hover:bg-white/[0.12]"
                            )}
                          >
                            <div className="text-[10px] opacity-75 capitalize">
                              {d.weekday}
                            </div>
                            <div className="font-display text-lg leading-none my-0.5">
                              {d.dayNum}
                            </div>
                            <div className="text-[10px] opacity-75">{d.month}</div>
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
                            "cursor-pointer py-1.5 rounded-lg text-xs font-medium border transition-colors",
                            time === slot
                              ? "bg-[#e5ccaa] text-[#14221d] border-[#e5ccaa]"
                              : "bg-white/[0.06] text-[#FAF4E9]/85 border-white/15 hover:bg-white/[0.12]"
                          )}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Ваше имя"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl bg-white/[0.08] border border-white/20 px-4 py-3 text-sm text-[#FAF4E9] placeholder:text-[#FAF4E9]/45 focus:outline-none focus:border-[#e5ccaa]"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="+7 (999) 123-45-67"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl bg-white/[0.08] border border-white/20 px-4 py-3 text-sm text-[#FAF4E9] placeholder:text-[#FAF4E9]/45 focus:outline-none focus:border-[#e5ccaa]"
                    />
                  </div>

                  <input
                    type="text"
                    placeholder="Комментарий или пожелание (необязательно)"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full rounded-xl bg-white/[0.08] border border-white/20 px-4 py-3 text-sm text-[#FAF4E9] placeholder:text-[#FAF4E9]/45 focus:outline-none focus:border-[#e5ccaa]"
                  />

                  {error && (
                    <p className="text-xs text-rose-200 bg-rose-950/60 border border-rose-400/30 rounded-xl px-3.5 py-2">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="cursor-pointer w-full rounded-full bg-[#e5ccaa] py-3.5 text-sm sm:text-base font-semibold text-[#14221d] hover:bg-[#eed9be] disabled:opacity-60 transition-colors"
                  >
                    {submitting ? "Отправляем..." : "Подтвердить запись"}
                  </button>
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
