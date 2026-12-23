import { NextResponse } from "next/server";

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

    const message = [
      `Новая онлайн-запись — Салон «Ника»`,
      `Направление: ${category || "-"}`,
      `Услуга: ${service} (${priceLabel || ""})`,
      `Длительность: ${duration || "-"}`,
      `Дата и время: ${date} в ${time}`,
      `Клиент: ${name}`,
      `Телефон: ${phone}`,
      comment ? `Комментарий: ${comment}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (botToken && chatId) {
      await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
        }),
      });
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
