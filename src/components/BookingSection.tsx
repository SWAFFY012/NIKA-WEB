"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { SALON_INFO, SERVICE_CATEGORIES, ServiceItem } from "@/data/salon";
import { cn } from "@/lib/utils";
import { BlurReveal } from "@/components/ui/blur-reveal";
import { Reveal } from "@/components/ui/reveal";
import VaporizeTextCycle, { Tag } from "@/components/ui/vapour-text-effect";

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

function getUpcomingDays(count = 10) {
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

export function BookingSection({
  selectedCategoryId,
  selectedService,
  onSelectCategory,
  onSelectService,
}: {
  selectedCategoryId: string;
  selectedService: ServiceItem;
  onSelectCategory: (id: string) => void;
  onSelectService: (service: ServiceItem) => void;
}) {
  const days = useMemo(() => getUpcomingDays(10), []);
  const [date, setDate] = useState(days[1]?.value ?? days[0].value);
  const [time, setTime] = useState("14:00");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [serviceOpen, setServiceOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServiceOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServiceOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  const activeCategory =
    SERVICE_CATEGORIES.find((c) => c.id === selectedCategoryId) ??
    SERVICE_CATEGORIES[0];

  const selectedDayObj = days.find((d) => d.value === date) ?? days[0];

  const messengerMessage = `Здравствуйте! Хочу записаться в салон «Ника»:\nУслуга: ${selectedService.name} (${selectedService.priceLabel})\nДата: ${selectedDayObj.dayNum} ${selectedDayObj.month}, ${time}\nИмя: ${name || "Не указано"}\nТелефон: ${phone || "Не указан"}${comment ? `\nКомментарий: ${comment}` : ""}`;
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
          category: activeCategory.title,
          service: selectedService.name,
          priceLabel: selectedService.priceLabel,
          duration: selectedService.duration,
          date,
          time,
          name: name.trim(),
          phone: phone.trim(),
          comment: comment.trim(),
        }),
      });
      if (!res.ok) throw new Error("Не удалось отправить заявку");
      setSubmitted(true);
    } catch {
      setError("Не удалось отправить заявку. Попробуйте ещё раз или напишите в мессенджер.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="booking" className="text-[#F6F1E9]">
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: Editorial copy & compact contacts (eleve-hair-studio style) */}
          <Reveal delay={0.08} y={24} className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#e5ccaa] mb-3">
                Онлайн-запись без предоплаты
              </p>
              <BlurReveal
                as="h2"
                inView
                speedReveal={1.8}
                speedSegment={0.65}
                className="font-display text-[clamp(40px,4.8vw,64px)] leading-[1.02] font-semibold text-[#FAF4E9]"
              >
                Заполните
              </BlurReveal>
              <p className="font-serif italic text-[clamp(38px,4.5vw,60px)] leading-[1.02] text-[#e5ccaa] -mt-1">
                анкету записи
              </p>
              <p className="mt-5 text-sm sm:text-base text-[#FAF4E9]/78 leading-relaxed max-w-md">
                Выберите направление, услугу и удобное время. Администратор
                перезвонит или напишет в течение 15 минут, чтобы подтвердить
                визит.
              </p>
            </div>

            <div className="space-y-3.5 pt-2 border-t border-[#e5ccaa]/18 text-sm sm:text-[15px] text-[#FAF4E9]/88">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 shrink-0 text-[#e5ccaa] mt-1" />
                <div>
                  <p className="font-medium text-[#FAF4E9]">{SALON_INFO.address}</p>
                  <p className="text-xs sm:text-sm text-[#FAF4E9]/65">
                    {SALON_INFO.addressDetail} · м. {SALON_INFO.metro.join(" / ")}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 shrink-0 text-[#e5ccaa]" />
                <span>{SALON_INFO.hours}</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 shrink-0 text-[#e5ccaa]" />
                <a
                  href={`tel:${SALON_INFO.phoneRaw}`}
                  className="font-medium text-[#FAF4E9] hover:text-[#e5ccaa] transition-colors"
                >
                  {SALON_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#e5ccaa]/30 bg-white/[0.06] px-5 py-2.5 text-sm font-medium text-[#FAF4E9] hover:bg-white/[0.14] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#e5ccaa] px-5 py-2.5 text-sm font-semibold text-[#14221d] hover:bg-[#eed9be] transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>Telegram @{SALON_INFO.telegramUsername}</span>
              </a>
            </div>
          </Reveal>

          {/* Right column: Gorilla Glass frosted booking form */}
          <Reveal delay={0.16} y={24} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="glass-card space-y-3 sm:space-y-5 rounded-2xl sm:rounded-[28px] p-4 sm:p-7 overflow-hidden"
            >
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="booking-confirmed"
                    initial={{ opacity: 0, filter: "blur(12px)", y: 18 }}
                    animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                    exit={{ opacity: 0, filter: "blur(10px)", y: -12 }}
                    transition={{ duration: 0.75, ease: [0.2, 0.7, 0.2, 1] }}
                    className="py-10 text-center space-y-5"
                  >
                    <div className="w-14 h-14 mx-auto rounded-full bg-[#e5ccaa]/20 text-[#e5ccaa] flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>

                    {/* Vaporize cycling confirmation heading */}
                    <div className="h-[64px] sm:h-[76px] w-full">
                      <VaporizeTextCycle
                        texts={[
                          "Спасибо, что записались!",
                          "Ждём вас в «Нике»",
                        ]}
                        font={{
                          fontFamily: "Playfair, Georgia, serif",
                          fontSize: "34px",
                          fontWeight: 600,
                        }}
                        color="rgb(229, 204, 170)"
                        spread={4}
                        density={7}
                        animation={{
                          vaporizeDuration: 1.8,
                          fadeInDuration: 0.9,
                          waitDuration: 1.9,
                        }}
                        direction="left-to-right"
                        alignment="center"
                        tag={Tag.H3}
                      />
                    </div>

                    <p className="text-sm sm:text-base text-[#F6F1E9]/88 max-w-md mx-auto leading-relaxed">
                      Ждём вас{" "}
                      <strong className="text-[#e5ccaa]">
                        {selectedDayObj.dayNum} {selectedDayObj.month} в {time}
                      </strong>{" "}
                      на услугу «{selectedService.name}». Администратор свяжется
                      с вами для подтверждения.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#F6F1E9] text-[#14221d] px-5 py-2.5 text-sm font-medium hover:bg-white transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href={telegramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#e5ccaa] text-[#1c2c27] px-5 py-2.5 text-sm font-medium hover:bg-[#eed9be] transition-colors"
                      >
                        <Send className="w-4 h-4" />
                        <span>Telegram</span>
                      </a>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="cursor-pointer rounded-full border border-[#e5ccaa]/45 bg-white/[0.06] px-5 py-2 text-xs sm:text-sm font-medium text-[#e5ccaa] hover:bg-white/[0.14] transition-colors"
                      >
                        Изменить запись
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName("");
                          setPhone("");
                          setComment("");
                        }}
                        className="cursor-pointer rounded-full border border-white/25 px-5 py-2 text-xs sm:text-sm font-medium text-[#FAF4E9] hover:bg-white/10 transition-colors"
                      >
                        Записаться повторно
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="booking-form-fields"
                    initial={{ opacity: 0, filter: "blur(8px)", y: 12 }}
                    animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                    exit={{ opacity: 0, filter: "blur(14px)", scale: 0.96, y: -12 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-3.5 sm:space-y-5"
                  >
                  {/* Step 1: Category & Custom Gorilla Glass Service Dropdown */}
                  <div>
                    <label className="block text-[11px] sm:text-xs font-medium uppercase tracking-[0.14em] text-[#e5ccaa] mb-2 sm:mb-3">
                      1. Направление и услуга
                    </label>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-2.5 sm:mb-4">
                      {SERVICE_CATEGORIES.map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => {
                            onSelectCategory(cat.id);
                            onSelectService(cat.items[0]);
                            setServiceOpen(false);
                          }}
                          className={cn(
                            "cursor-pointer px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11.5px] sm:text-sm font-medium border backdrop-blur-md transition-all",
                            cat.id === activeCategory.id
                              ? "bg-[#e5ccaa] text-[#1c2c27] border-[#e5ccaa] shadow-[0_6px_18px_rgba(229,204,170,0.22)]"
                              : "bg-white/[0.06] text-[#F6F1E9]/85 border-white/15 hover:bg-white/[0.12] hover:border-white/30"
                          )}
                        >
                          {cat.shortTitle}
                        </button>
                      ))}
                    </div>

                    {/* Custom Frosted Gorilla Glass Dropdown (replaces native OS select) */}
                    <div ref={dropdownRef} className="relative">
                      <button
                        type="button"
                        aria-haspopup="listbox"
                        aria-expanded={serviceOpen}
                        onClick={() => setServiceOpen((prev) => !prev)}
                        className={cn(
                          "cursor-pointer w-full flex items-center justify-between gap-2 rounded-xl sm:rounded-2xl bg-white/[0.06] backdrop-blur-md border px-3.5 sm:px-4 py-2.5 sm:py-3.5 text-left text-xs sm:text-base text-[#FAF4E9] transition-all",
                          serviceOpen
                            ? "border-[#e5ccaa]/75 bg-white/[0.1] shadow-[0_0_0_1px_rgba(229,204,170,0.25)]"
                            : "border-white/18 hover:border-white/35"
                        )}
                      >
                        <span className="truncate">
                          <span className="font-medium">{selectedService.name}</span>
                          <span className="text-[#e5ccaa] ml-2">
                            {selectedService.priceLabel}
                          </span>
                          <span className="text-[#FAF4E9]/55 text-xs ml-2">
                            ({selectedService.duration})
                          </span>
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 shrink-0 text-[#e5ccaa] transition-transform duration-200",
                            serviceOpen && "rotate-180"
                          )}
                        />
                      </button>

                      <AnimatePresence>
                        {serviceOpen && (
                          <motion.ul
                            role="listbox"
                            initial={{ opacity: 0, y: -8, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -6, scale: 0.98 }}
                            transition={{
                              duration: 0.22,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="glass-popover absolute left-0 right-0 z-30 mt-2 max-h-72 overflow-y-auto rounded-2xl p-2"
                          >
                            {activeCategory.items.map((item) => {
                              const active = item.id === selectedService.id;
                              return (
                                <li key={item.id} role="option" aria-selected={active}>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      onSelectService(item);
                                      setServiceOpen(false);
                                    }}
                                    className={cn(
                                      "cursor-pointer w-full flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors",
                                      active
                                        ? "bg-[#e5ccaa]/18 text-[#e5ccaa]"
                                        : "text-[#FAF4E9]/90 hover:bg-white/[0.08]"
                                    )}
                                  >
                                    <div className="min-w-0">
                                      <div className="font-medium truncate">
                                        {item.name}
                                      </div>
                                      <div className="text-xs text-[#FAF4E9]/55 mt-0.5">
                                        {item.priceLabel} · {item.duration}
                                      </div>
                                    </div>
                                    {active && (
                                      <Check className="h-4 w-4 shrink-0 text-[#e5ccaa]" />
                                    )}
                                  </button>
                                </li>
                              );
                            })}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Step 2: Date & Time */}
                  <div>
                    <label className="block text-[11px] sm:text-xs font-medium uppercase tracking-[0.14em] text-[#e5ccaa] mb-2 sm:mb-3">
                      2. Дата и время визита
                    </label>
                    <div className="flex gap-1.5 sm:gap-2 overflow-x-auto pb-1.5 sm:pb-2">
                      {days.map((d) => {
                        const active = d.value === date;
                        return (
                          <button
                            key={d.value}
                            type="button"
                            onClick={() => setDate(d.value)}
                            className={cn(
                              "cursor-pointer shrink-0 min-w-[54px] sm:min-w-[76px] rounded-xl sm:rounded-2xl border px-2 sm:px-3 py-1.5 sm:py-2.5 text-center backdrop-blur-md transition-all",
                              active
                                ? "bg-[#e5ccaa] text-[#14221d] border-[#e5ccaa]"
                                : "bg-white/[0.05] text-[#F6F1E9]/85 border-white/15 hover:bg-white/[0.1]"
                            )}
                          >
                            <div className="text-[10px] sm:text-[11px] opacity-75 capitalize">
                              {d.weekday}
                            </div>
                            <div className="font-display text-lg sm:text-2xl leading-none my-0.5 sm:my-1">
                              {d.dayNum}
                            </div>
                            <div className="text-[10px] sm:text-[11px] opacity-75">{d.month}</div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-2 sm:mt-3 grid grid-cols-4 sm:grid-cols-5 gap-1.5 sm:gap-2">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTime(slot)}
                          className={cn(
                            "cursor-pointer py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-[11px] sm:text-sm font-medium border backdrop-blur-md transition-colors",
                            time === slot
                              ? "bg-[#e5ccaa] text-[#172e28] border-[#e5ccaa]"
                              : "bg-white/[0.05] text-[#F6F1E9]/85 border-white/15 hover:bg-white/[0.1]"
                          )}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Step 3: Contact */}
                  <div>
                    <label className="block text-[11px] sm:text-xs font-medium uppercase tracking-[0.14em] text-[#e5ccaa] mb-2 sm:mb-3">
                      3. Ваши контакты
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                      <input
                        type="text"
                        required
                        placeholder="Ваше имя"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-xl sm:rounded-2xl bg-white/[0.06] border border-white/18 px-3.5 sm:px-4 py-2.5 sm:py-3.5 text-sm text-[#F6F1E9] placeholder:text-[#F6F1E9]/45 focus:outline-none focus:border-[#e5ccaa]/75 transition-colors"
                      />
                      <input
                        type="tel"
                        required
                        placeholder="+7 (999) 123-45-67"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl sm:rounded-2xl bg-white/[0.06] border border-white/18 px-3.5 sm:px-4 py-2.5 sm:py-3.5 text-sm text-[#F6F1E9] placeholder:text-[#F6F1E9]/45 focus:outline-none focus:border-[#e5ccaa]/75 transition-colors"
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="Пожелания к мастеру или услуге (необязательно)"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="mt-2 sm:mt-3 w-full rounded-xl sm:rounded-2xl bg-white/[0.06] border border-white/18 px-3.5 sm:px-4 py-2.5 sm:py-3.5 text-sm text-[#F6F1E9] placeholder:text-[#F6F1E9]/45 focus:outline-none focus:border-[#e5ccaa]/75 transition-colors"
                    />
                  </div>

                  {error && (
                    <p className="text-xs sm:text-sm text-rose-200 bg-rose-950/60 border border-rose-400/30 rounded-xl px-3.5 py-2">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="cursor-pointer w-full rounded-full bg-[#e5ccaa] text-[#1c2c27] py-3 sm:py-4 text-sm sm:text-base font-semibold transition-colors hover:bg-[#eed9be] disabled:opacity-60"
                  >
                    {submitting
                      ? "Отправляем запись..."
                      : "Подтвердить онлайн-запись"}
                  </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
