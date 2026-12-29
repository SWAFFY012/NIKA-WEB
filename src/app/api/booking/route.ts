import { NextResponse } from "next/server";

function escapeTelegramHtml(value: unknown) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { category, service, priceLabel, duration, date, time, name, phone, comment } =
      body ?? {};

    if (!name || !phone || !service || !date || !time) {
      return NextResponse.json(
        { ok: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    const formattedDate = /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(date) : null;
    const dateLabel = formattedDate && Number.isFinite(formattedDate.getTime())
      ? formattedDate.toLocaleDateString("ru-RU", {
          day: "numeric",
          month: "long",
          timeZone: "UTC",
        })
      : date;
    const message = [
      "🌸 <i><u>Новая заявка · Студия красоты «Ника»</u></i>",
      `📍 <b>Направление:</b> ${escapeTelegramHtml(category || "—")}`,
      `✂️ <b>Услуга:</b> ${escapeTelegramHtml(service)}${priceLabel ? ` · ${escapeTelegramHtml(priceLabel)}` : ""}`,
      `⏱ <b>Длительность:</b> ${escapeTelegramHtml(duration || "—")}`,
      `📅 <b>Дата и время:</b> ${escapeTelegramHtml(dateLabel)}, ${escapeTelegramHtml(time)}`,
      `👤 <b>Клиент:</b> ${escapeTelegramHtml(name)}`,
      `📞 <b>Телефон:</b> ${escapeTelegramHtml(phone)}`,
      comment ? `💬 <b>Комментарий:</b> ${escapeTelegramHtml(comment)}` : null,
    ]
      .filter(Boolean)
      .join("\n\n");

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (botToken && chatId) {
      const telegramResponse = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          parse_mode: "HTML",
        }),
      });
      if (!telegramResponse.ok) {
        return NextResponse.json(
          { ok: false, error: "Telegram delivery failed" },
          { status: 502 }
        );
      }
    } else {
      console.log("[NIKA BOOKING]", message);
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request" },
      { status: 500 }
    );
  }
}
