import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Send, X, Check } from "lucide-react";

const CONTACT_METHODS = ["MAX", "Telegram", "WhatsApp", "Телефонный звонок"] as const;
type ContactMethod = (typeof CONTACT_METHODS)[number];

function getUtm(): Record<string, string> {
  const utm: Record<string, string> = {};
  new URLSearchParams(window.location.search).forEach((value, key) => {
    if (key.startsWith("utm_") || key === "gclid" || key === "yclid") utm[key] = value;
  });
  return utm;
}

export function BookingModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [contactMethod, setContactMethod] = useState<ContactMethod | "">("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [consent, setConsent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    setError("");

    if (!contactMethod) {
      setError("Выберите, как с вами удобно связаться");
      return;
    }
    if (!name.trim()) {
      setError("Укажите ваше имя");
      return;
    }
    if (phone.trim().length < 5) {
      setError("Укажите ваш номер телефона");
      return;
    }
    if (!consent) {
      setError("Подтвердите согласие на обработку персональных данных");
      return;
    }

    setSending(true);
    try {
      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/consultation-lead`;
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          contactMethod,
          comment: comment.trim(),
          pageUrl: window.location.href,
          utm: getUtm(),
        }),
      });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.ok) {
        throw new Error(data?.error || "Не удалось отправить заявку. Попробуйте ещё раз.");
      }
      if (typeof fbq !== "undefined") {
        fbq("track", "Lead", { content_name: "Rasstavanie" });
      }
      window.location.href = `/thanks${window.location.search}`;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Не удалось отправить заявку. Попробуйте ещё раз.");
      setSending(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-ink/60 backdrop-blur-sm p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget && !sending) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Запись на консультацию"
        className="w-full sm:max-w-[520px] max-h-[92vh] overflow-y-auto bg-paper rounded-t-[16px] sm:rounded-[6px] shadow-[0_24px_70px_#0a3d3c50] border border-line"
      >
        <div className="sticky top-0 bg-paper/95 backdrop-blur-md flex items-center justify-between gap-3 px-6 py-4 border-b border-line">
          <h2 className="text-[22px] md:text-[26px] leading-[1.25] m-0">Запись на консультацию</h2>
          <button
            type="button"
            onClick={onClose}
            disabled={sending}
            aria-label="Закрыть форму"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sage text-deep transition-all duration-200 hover:bg-deep hover:text-white cursor-pointer disabled:opacity-50"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="px-6 py-6 space-y-5">
          <fieldset disabled={sending} className="border-0 p-0 m-0">
            <legend className="text-base font-bold text-ink mb-2.5 p-0">Как с вами удобнее связаться?</legend>
            <div className="grid grid-cols-2 gap-2.5">
              {CONTACT_METHODS.map((m) => (
                <label
                  key={m}
                  className={`flex items-center gap-2.5 cursor-pointer border-2 rounded-[3px] px-4 py-3 text-base transition-all duration-150 ${
                    contactMethod === m
                      ? "border-deep bg-cream text-deep font-bold"
                      : "border-line bg-paper text-body hover:border-olive"
                  }`}
                >
                  <input
                    type="radio"
                    name="contact-method"
                    value={m}
                    checked={contactMethod === m}
                    onChange={() => setContactMethod(m)}
                    className="sr-only"
                  />
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                      contactMethod === m ? "border-deep bg-deep text-white" : "border-line bg-paper"
                    }`}
                  >
                    {contactMethod === m && <Check className="h-3 w-3" strokeWidth={3} />}
                  </span>
                  {m}
                </label>
              ))}
            </div>
            <p className="text-[13px] leading-[1.55] text-muted mt-2.5 mb-0">
              Мы свяжемся с вами только выбранным способом. Без вашего согласия звонить не будем
            </p>
          </fieldset>

          <label className="block">
            <span className="block text-base font-bold text-ink mb-1.5">
              Ваше имя <span className="text-rose2">*</span>
            </span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={100}
              autoComplete="name"
              placeholder="Анна"
              className="w-full border-2 border-line rounded-[3px] bg-cream/50 px-4 py-3 text-base text-ink placeholder:text-muted/60 focus:outline-none focus:border-deep transition-colors"
            />
          </label>

          <label className="block">
            <span className="block text-base font-bold text-ink mb-1.5">
              Ваш номер телефона <span className="text-rose2">*</span>
            </span>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              maxLength={30}
              autoComplete="tel"
              placeholder="+375 (__) ___-__-__"
              className="w-full border-2 border-line rounded-[3px] bg-cream/50 px-4 py-3 text-base text-ink placeholder:text-muted/60 focus:outline-none focus:border-deep transition-colors"
            />
          </label>

          <label className="block">
            <span className="block text-base font-bold text-ink mb-1.5">Комментарий</span>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              maxLength={1000}
              rows={3}
              placeholder="Например, удобное время для звонка"
              className="w-full border-2 border-line rounded-[3px] bg-cream/50 px-4 py-3 text-base text-ink placeholder:text-muted/60 focus:outline-none focus:border-deep transition-colors resize-y"
            />
          </label>

          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-1 h-5 w-5 shrink-0 accent-[#0D6E6C] cursor-pointer"
            />
            <span className="text-[13px] leading-[1.55] text-muted">
              Я даю согласие на обработку моих персональных данных для обратной связи по заявке
            </span>
          </label>

          {error && (
            <p role="alert" className="text-[14px] leading-[1.5] text-red-700 bg-red-50 border border-red-200 rounded-[3px] px-4 py-3 m-0">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={sending}
            className="group w-full inline-flex items-center justify-center gap-3 bg-deep hover:bg-ink text-white shadow-[0_8px_24px_#0d6e6c40] hover:shadow-[0_12px_30px_#0a3d3c50] px-7 py-4 text-base font-bold tracking-[0.045em] rounded-[3px] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep"
          >
            {sending ? (
              "Отправляем…"
            ) : (
              <>
                Отправить заявку
                <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
