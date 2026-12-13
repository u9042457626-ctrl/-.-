import { createClient } from "npm:@supabase/supabase-js@2.47.10";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

type LeadPayload = {
  name?: unknown;
  phone?: unknown;
  contactMethod?: unknown;
  comment?: unknown;
  pageUrl?: unknown;
  utm?: unknown;
};

function text(v: unknown, max: number): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    if (req.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), {
        status: 405,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const botToken = Deno.env.get("TELEGRAM_BOT_TOKEN");
    const channel = Deno.env.get("TELEGRAM_CHANNEL_ID");
    const missing: string[] = [];
    if (!botToken) missing.push("TELEGRAM_BOT_TOKEN");
    if (!channel) missing.push("TELEGRAM_CHANNEL_ID");
    if (missing.length > 0) {
      return new Response(
        JSON.stringify({ error: `Telegram is not configured: missing ${missing.join(", ")}` }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const payload = (await req.json().catch(() => null)) as LeadPayload | null;
    if (!payload) {
      return new Response(JSON.stringify({ error: "Invalid JSON body" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const name = text(payload.name, 100);
    const phone = text(payload.phone, 30);
    const contactMethod = text(payload.contactMethod, 40);
    const comment = text(payload.comment, 1000);
    const pageUrl = text(payload.pageUrl, 500);
    const utm = payload.utm && typeof payload.utm === "object" && !Array.isArray(payload.utm)
      ? payload.utm as Record<string, string>
      : {};

    if (!name || !phone || !contactMethod) {
      return new Response(JSON.stringify({ error: "Заполните обязательные поля" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    const { error: insertError } = await supabase
      .from("consultation_requests")
      .insert({ name, phone, contact_method: contactMethod, comment: comment || null, page_url: pageUrl || null, utm });

    if (insertError) {
      return new Response(JSON.stringify({ error: "Не удалось сохранить заявку" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const now = new Date().toLocaleString("ru-RU", { timeZone: "Europe/Minsk", dateStyle: "long", timeStyle: "short" });
    const utmLine = Object.entries(utm)
      .filter(([, v]) => v)
      .map(([k, v]) => `${escapeHtml(k)}: ${escapeHtml(String(v).slice(0, 200))}`)
      .join("\n");

    const message =
      `🔔 <b>Новая заявка</b>\n` +
      `📍 Источник: 2 Психолог после расставания лендинг\n` +
      `👤 Имя: ${escapeHtml(name)}\n` +
      `📱 Телефон: ${escapeHtml(phone)}\n` +
      `💬 Способ связи: ${escapeHtml(contactMethod)}\n` +
      `📝 Комментарий: ${escapeHtml(comment) || "—"}\n` +
      `📅 Дата и время: ${now}\n` +
      (pageUrl ? `🔗 Страница: ${escapeHtml(pageUrl)}\n` : "") +
      (utmLine ? `🏷 UTM:\n${utmLine}` : "");

    const tgResponse = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: channel,
        text: message,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });

    const tgResult = await tgResponse.json().catch(() => null);
    if (!tgResponse.ok || !tgResult?.ok) {
      console.error("Telegram send failed", tgResponse.status, tgResult);
      return new Response(JSON.stringify({ error: "Не удалось отправить заявку в Telegram" }), {
        status: 502,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: "Внутренняя ошибка сервера" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
