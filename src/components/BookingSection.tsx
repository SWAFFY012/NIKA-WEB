"use client";

import { useState, useMemo } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { SALON_INFO, SERVICE_CATEGORIES, ServiceItem } from "@/data/salon";
import { cn } from "@/lib/utils";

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
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const activeCategory =
    SERVICE_CATEGORIES.find((c) => c.id === selectedCategoryId) ??
    SERVICE_CATEGORIES[0];

  const selectedDayObj = days.find((d) => d.value === date) ?? days[0];

  const whatsappText = encodeURIComponent(
    `Здравствуйте! Хочу записаться в салон «Ника»:\nУслуга: ${selectedService.name} (${selectedService.priceLabel})\nДата: ${selectedDayObj.dayNum} ${selectedDayObj.month}, ${time}\nИмя: ${name || "Не указано"}\nТелефон: ${phone || "Не указан"}${comment ? `\nКомментарий: ${comment}` : ""}`
  );
  const whatsappUrl = `https://wa.me/${SALON_INFO.whatsappNumber}?text=${whatsappText}`;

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
      setError("Не удалось отправить заявку. Попробуйте ещё раз или напишите в WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="booking"
      className="py-20 md:py-28 bg-[var(--surface-wine)] text-[#F6F1E9]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#C5A86E] mb-2">
            Онлайн-запись без предоплаты
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.03] font-normal">
            Выберите удобное время за 30 секунд
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left column: step-by-step booking */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 space-y-8 rounded-3xl bg-white/[0.06] border border-white/15 p-6 sm:p-8 backdrop-blur-sm"
          >
            {submitted ? (
              <div className="py-8 text-center space-y-5">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#C5A86E]/20 text-[#C5A86E] flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display text-4xl font-normal">
                  Заявка принята!
                </h3>
                <p className="text-sm sm:text-base text-[#F6F1E9]/80 max-w-md mx-auto leading-relaxed">
                  Администратор салона «Ника» свяжется с вами в ближайшее время
                  для подтверждения записи на{" "}
                  <strong>
                    {selectedDayObj.dayNum} {selectedDayObj.month} в {time}
                  </strong>
                  .
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#F6F1E9] text-[var(--ink-primary)] px-6 py-3 text-sm font-medium hover:bg-white transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Продублировать в WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setComment("");
                    }}
                    className="cursor-pointer rounded-full border border-white/25 px-5 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors"
                  >
                    Записаться ещё раз
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Step 1: Category & Service */}
                <div>
                  <label className="block text-sm font-medium text-[#C5A86E] mb-3">
                    1. Направление и услуга
                  </label>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {SERVICE_CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          onSelectCategory(cat.id);
                          onSelectService(cat.items[0]);
                        }}
                        className={cn(
                          "cursor-pointer px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors",
                          cat.id === activeCategory.id
                            ? "bg-[#F6F1E9] text-[var(--ink-primary)] border-[#F6F1E9]"
                            : "bg-white/5 text-[#F6F1E9]/80 border-white/15 hover:bg-white/10"
                        )}
                      >
                        {cat.shortTitle}
                      </button>
                    ))}
                  </div>

                  <select
                    aria-label="Выберите услугу"
                    value={selectedService.id}
                    onChange={(e) => {
                      const found = activeCategory.items.find(
                        (i) => i.id === e.target.value
                      );
                      if (found) onSelectService(found);
                    }}
                    className="w-full rounded-2xl bg-[#270A0F] border border-white/20 px-4 py-3.5 text-sm sm:text-base text-[#F6F1E9] focus:outline-none focus:border-[#C5A86E]"
                  >
                    {activeCategory.items.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name} — {item.priceLabel} ({item.duration})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Step 2: Date & Time */}
                <div>
                  <label className="block text-sm font-medium text-[#C5A86E] mb-3">
                    2. Дата и время визита
                  </label>
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {days.map((d) => {
                      const active = d.value === date;
                      return (
                        <button
                          key={d.value}
                          type="button"
                          onClick={() => setDate(d.value)}
                          className={cn(
                            "cursor-pointer shrink-0 min-w-[76px] rounded-2xl border px-3 py-2.5 text-center transition-all",
                            active
                              ? "bg-[#F6F1E9] text-[var(--ink-primary)] border-[#F6F1E9]"
                              : "bg-white/5 text-[#F6F1E9]/85 border-white/15 hover:bg-white/10"
                          )}
                        >
                          <div className="text-[11px] opacity-75 capitalize">
                            {d.weekday}
                          </div>
                          <div className="font-display text-2xl leading-none my-1">
                            {d.dayNum}
                          </div>
                          <div className="text-[11px] opacity-75">{d.month}</div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-3 grid grid-cols-4 sm:grid-cols-6 gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTime(slot)}
                        className={cn(
                          "cursor-pointer py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors",
                          time === slot
                            ? "bg-[#C5A86E] text-[#1F1814] border-[#C5A86E]"
                            : "bg-white/5 text-[#F6F1E9]/85 border-white/15 hover:bg-white/10"
                        )}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 3: Contact */}
                <div>
                  <label className="block text-sm font-medium text-[#C5A86E] mb-3">
                    3. Ваши контакты
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Ваше имя"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-2xl bg-[#270A0F] border border-white/20 px-4 py-3.5 text-sm text-[#F6F1E9] placeholder:text-[#F6F1E9]/45 focus:outline-none focus:border-[#C5A86E]"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="+7 (999) 123-45-67"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-2xl bg-[#270A0F] border border-white/20 px-4 py-3.5 text-sm text-[#F6F1E9] placeholder:text-[#F6F1E9]/45 focus:outline-none focus:border-[#C5A86E]"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Пожелания к мастеру или услуге (необязательно)"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="mt-3 w-full rounded-2xl bg-[#270A0F] border border-white/20 px-4 py-3.5 text-sm text-[#F6F1E9] placeholder:text-[#F6F1E9]/45 focus:outline-none focus:border-[#C5A86E]"
                  />
                </div>

                {error && (
                  <p className="text-sm text-rose-200 bg-rose-950/60 border border-rose-400/30 rounded-xl px-4 py-2.5">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="cursor-pointer w-full rounded-full bg-[#F6F1E9] text-[var(--ink-primary)] py-4 text-base font-medium transition-all hover:bg-white disabled:opacity-60"
                >
                  {submitting ? "Отправляем запись..." : "Подтвердить онлайн-запись"}
                </button>
              </>
            )}
          </form>

          {/* Right column: Sticky live booking summary (7kpacok-inspired) */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28 rounded-3xl bg-[#F6F1E9] text-[var(--ink-primary)] p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between pb-5 border-b border-[var(--border-hairline)]">
              <span className="font-display text-3xl font-normal">
                Ваш визит
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full bg-[var(--surface-sand)] text-[var(--ink-primary)]">
                <Sparkles className="w-3.5 h-3.5 text-[#9A7B3E]" />
                Предоплата 0 ₽
              </span>
            </div>

            <div className="py-5 space-y-4 border-b border-[var(--border-hairline)] text-sm">
              <div>
                <div className="text-xs text-[var(--ink-muted)] mb-0.5">
                  Выбранная услуга
                </div>
                <div className="font-medium text-base">
                  {selectedService.name}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[var(--surface-sand)]/70 p-3">
                  <div className="flex items-center gap-1.5 text-xs text-[var(--ink-muted)] mb-1">
                    <Calendar className="w-3.5 h-3.5" />
                    Дата и время
                  </div>
                  <div className="font-medium">
                    {selectedDayObj.dayNum} {selectedDayObj.month}, {time}
                  </div>
                </div>
                <div className="rounded-2xl bg-[var(--surface-sand)]/70 p-3">
                  <div className="flex items-center gap-1.5 text-xs text-[var(--ink-muted)] mb-1">
                    <Clock className="w-3.5 h-3.5" />
                    Длительность
                  </div>
                  <div className="font-medium">{selectedService.duration}</div>
                </div>
              </div>

              <div className="flex items-start gap-2 text-xs text-[var(--ink-muted)]">
                <MapPin className="w-4 h-4 shrink-0 text-[#9A7B3E] mt-0.5" />
                <span>
                  {SALON_INFO.address} · {SALON_INFO.addressDetail}
                </span>
              </div>
            </div>

            <div className="pt-5 flex items-baseline justify-between">
              <span className="text-sm text-[var(--ink-muted)]">
                Ориентировочная стоимость
              </span>
              <span className="font-display text-3xl text-[var(--ink-primary)]">
                {selectedService.priceLabel}
              </span>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-hairline)] py-3 text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--surface-sand)] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Или записаться через WhatsApp</span>
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
