import { useState, useEffect, useRef } from "react";
import type { ReactNode, MouseEvent } from "react";
import { ArrowUpRight, MessageCircle, Send, ShieldCheck, Clock, Users, Lock, CircleDollarSign, Check } from "lucide-react";
import { BookingModal } from "./BookingModal";
import { ymHit } from "./metrika";

const MAX_LINK =
  "https://max.ru/u/f9LHodD0cOIKokIuWjhsXc-0eFyenee1irAqLiCcWJU3FF1zKLVIGgjhuHE";

const heroImg =
  "https://images.pexels.com/photos/5253698/pexels-photo-5253698.jpeg?auto=compress&cs=tinysrgb&h=1400&w=1000";
const communityImg =
  "https://images.pexels.com/photos/7155948/pexels-photo-7155948.jpeg?auto=compress&cs=tinysrgb&h=900&w=1000";
const finalImg =
  "https://images.pexels.com/photos/14313678/pexels-photo-14313678.jpeg?auto=compress&cs=tinysrgb&h=900&w=700";

// Block 2 — states (recognising the problem)
const states = [
  "Постоянно думаете о бывшем партнёре",
  "Не можете отпустить прошлое",
  "Продолжаете надеяться, что отношения восстановятся",
  "Испытываете обиду, злость или чувство вины",
  "Чувствуете одиночество и внутреннюю пустоту",
  "Не представляете, как жить дальше",
];

// Block 4 — how a psychologist can help
const helpDirections = [
  "Справиться с душевной болью и тревогой",
  "Разобраться в своих чувствах и переживаниях",
  "Понять, почему так трудно отпустить прошлое",
  "Справиться с обидой и чувством вины",
  "Восстановить самооценку и уверенность в себе",
  "Постепенно вернуться к полноценной жизни",
];

// Block 5 — how the consultation goes
const steps = [
  {
    num: "01",
    title: "Рассказываете о ситуации",
    text: "Вы рассказываете о своей ситуации и о том, что вас беспокоит.",
  },
  {
    num: "02",
    title: "Разбираетесь в причинах",
    text: "Вместе с психологом разбираетесь в причинах своего эмоционального состояния.",
  },
  {
    num: "03",
    title: "Определяете, что мешает",
    text: "Определяете, что мешает вам справиться с переживаниями.",
  },
  {
    num: "04",
    title: "Намечаете шаги",
    text: "Намечаете дальнейшие шаги для эмоционального восстановления.",
  },
];

// Block 6 — community principles
const principles = [
  { icon: Users, text: "Индивидуальные онлайн-консультации" },
  { icon: Clock, text: "Внимательное отношение к вашей ситуации" },
  { icon: Lock, text: "Возможность получить поддержку, не выходя из дома" },
];

// Block 8 — how to sign up (3 steps)
const applySteps = [
  {
    num: "01",
    title: "Оставьте заявку",
    text: "Заполните короткую форму и выберите удобный способ связи.",
  },
  {
    num: "02",
    title: "Выберите время",
    text: "Мы свяжемся с вами выбранным способом и поможем подобрать удобное время консультации.",
  },
  {
    num: "03",
    title: "Поговорите с психологом",
    text: "В назначенное время подключитесь к индивидуальной онлайн-консультации.",
  },
];

function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`text-[11px] md:text-[12px] leading-[1.5] tracking-[0.19em] uppercase font-bold text-rose2 ${className}`}
    >
      {children}
    </div>
  );
}

function CTAButton({
  children,
  variant = "deep",
  className = "",
  onOpenForm,
}: {
  children: ReactNode;
  variant?: "deep" | "outline";
  className?: string;
  onOpenForm: () => void;
}) {
  const base =
    variant === "deep"
      ? "bg-deep hover:bg-ink text-white shadow-[0_8px_24px_#0d6e6c40] hover:shadow-[0_12px_30px_#0a3d3c50]"
      : "bg-transparent border-2 border-deep text-deep hover:bg-deep hover:text-white";
  return (
    <button
      type="button"
      onClick={onOpenForm}
      data-event="telegram-click"
      className={`group inline-flex items-center justify-center gap-3 cursor-pointer ${base} no-underline px-7 py-4 text-base md:text-[16px] font-bold tracking-[0.045em] rounded-[3px] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep ${className}`}
    >
      {children}
      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </button>
  );
}

function AppRasstavanie() {
  const heroRef = useRef<HTMLElement>(null);
  const [showSticky, setShowSticky] = useState(false);
  const [formOpen, setFormOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const hero = heroRef.current;
      if (!hero) return;
      setShowSticky(window.scrollY > hero.offsetHeight);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    ymHit(window.location.href, document.title);
  }, []);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    const hash = window.location.hash;
    if (!hash || hash === "#top" || hash === "#") {
      window.scrollTo(0, 0);
      requestAnimationFrame(() => window.scrollTo(0, 0));
      return;
    }
    const el = document.getElementById(hash.slice(1));
    if (!el) {
      window.scrollTo(0, 0);
      return;
    }
    requestAnimationFrame(() => el.scrollIntoView({ behavior: "smooth", block: "start" }));
  }, []);

  function openFormAndTrack(e?: MouseEvent) {
    e?.preventDefault();
    if (typeof fbq !== "undefined") {
      fbq("track", "Lead", { content_name: "Rasstavanie" });
    }
    setFormOpen(true);
  }

  return (
    <div id="top" className="min-h-screen bg-bg text-ink">
      <header className="relative md:sticky md:top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-md py-2.5 md:py-4">
        <div className="w-full max-w-[1160px] mx-auto px-4 md:px-6 flex justify-between items-center gap-3 md:gap-5">
          <a href="#top" className="flex items-center gap-2 md:gap-3 no-underline text-ink min-w-0">
            <span className="flex h-9 w-9 md:h-10 md:w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-sage">
              <img
                src="/images/Минималистичныи_зеленыи_логотип_с_лотосом.webp"
                alt="Пространство психологии — логотип"
                className="logo-mark h-full w-full object-cover"
              />
            </span>
            <span className="font-sans text-[13px] sm:text-sm md:text-xl font-bold leading-[1.2] min-w-0">
              <span className="sm:hidden block">Пространство<br />психологии</span>
              <span className="hidden sm:inline">Пространство психологии</span>
              <span className="hidden sm:block font-sans text-[11px] tracking-[0.16em] uppercase text-muted mt-0.5">
                Психологическое сообщество
              </span>
            </span>
          </a>
          <div className="flex items-center gap-2 md:gap-3 shrink-0">
            <div className="flex md:hidden items-center gap-1.5">
              <a
                href="https://t.me/prostranstvo_psihologii"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-sage text-deep text-[13px] font-bold tracking-[0.04em] transition-all duration-200 hover:bg-deep hover:text-white"
              >
                <Send className="h-3.5 w-3.5" strokeWidth={1.5} />
                Telegram
              </a>
              <a
                href={MAX_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="MAX"
                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-sage text-deep text-[13px] font-bold tracking-[0.04em] transition-all duration-200 hover:bg-deep hover:text-white"
              >
                <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.5} />
                MAX
              </a>
            </div>
            <div className="text-[13px] md:text-[13px] text-muted hidden lg:block">
              Консультация психолога
            </div>
            <div className="hidden md:flex items-center gap-2">
              <a
                href="https://t.me/prostranstvo_psihologii"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 no-underline bg-sage text-deep px-4 py-2.5 text-[14px] font-bold tracking-[0.045em] rounded-[3px] transition-all duration-200 hover:bg-deep hover:text-white hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep"
              >
                <Send className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                Написать в Telegram
              </a>
              <a
                href={MAX_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 no-underline bg-sage text-deep px-4 py-2.5 text-[14px] font-bold tracking-[0.045em] rounded-[3px] transition-all duration-200 hover:bg-deep hover:text-white hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep"
              >
                <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                Написать в MAX
              </a>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* 1. Hero */}
        <section ref={heroRef} className="hero-section relative overflow-hidden pt-2 pb-12 md:py-16">
          <div className="w-full max-w-[1160px] mx-auto px-6 grid md:grid-cols-[1.05fr_0.95fr] gap-8 md:gap-[6%] items-center">
            <div className="order-1 md:order-1 reveal">
              <h1 className="text-[32px] md:text-[56px] leading-[1.15] mt-2 mb-4 md:my-5">
                Психолог после расставания — онлайн
              </h1>
              <p className="text-lg leading-[1.6] text-body max-w-[530px] mb-3">
                Поможем справиться с душевной болью, отпустить прошлое и вернуть внутреннее спокойствие.
              </p>
              <div className="flex flex-col items-start gap-2.5 text-base md:text-[16px] text-deep mb-5">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 shrink-0" strokeWidth={2.5} /> Онлайн · 60 минут
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 shrink-0" strokeWidth={2.5} /> Стоимость консультации — 1 500 ₽
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4 shrink-0" strokeWidth={2.5} /> Не почувствуете пользы — вернём деньги
                </span>
              </div>
              <CTAButton onOpenForm={() => openFormAndTrack()}>Записаться на консультацию</CTAButton>
            </div>
            <div className="image-frame order-2 md:order-2 h-[380px] md:h-[560px] bg-[#c8e4e4] overflow-hidden reveal reveal-delay-1">
              <img
                src={heroImg}
                alt="Женщина у окна в спокойной утренней обстановке"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </section>

        {/* 2. Узнаёте себя? */}
        <section id="symptoms" className="editorial-section relative overflow-hidden bg-paper py-14 md:py-24 scroll-mt-4 md:scroll-mt-20">
          <div className="w-full max-w-[1160px] mx-auto px-6">
            <h2 className="text-[32px] md:text-[52px] leading-[1.2] my-3 md:my-6 max-w-[700px] mx-auto text-center">
              Узнаёте себя?
            </h2>
            <div className="grid sm:grid-cols-2 gap-3.5 mt-8">
              {states.map((title, i) => (
                <article
                  key={title}
                  className={`botanical-card flex items-center bg-cream p-6 md:p-8 border border-line min-h-[110px] reveal reveal-delay-${(i % 4) + 1}`} 
                >
                  <div className="w-full flex items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage font-sans text-base font-bold tabular-nums text-deep leading-none">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-base md:text-[18px] leading-[1.5] text-left m-0">{title}</h3>
                  </div>
                </article>
              ))}
            </div>
            <p className="font-sans text-base md:text-[18px] font-semibold leading-[1.6] text-deep mt-10 max-w-[860px] mx-auto text-center">
              Даже если отношения закончились, эмоциональная связь с близким человеком может сохраняться долгое время.
            </p>
          </div>
        </section>

        {/* 3. Почему после разрыва отношений так трудно? — компактный блок */}
        <section id="reasons" className="reasons-section relative overflow-hidden py-14 md:py-24 scroll-mt-4 md:scroll-mt-20">
          <div className="w-full max-w-[700px] mx-auto px-6 text-center">
            <h2 className="text-[32px] md:text-[52px] leading-[1.2] my-3 md:my-6">
              Почему после разрыва отношений так трудно?
            </h2>
            <div className="space-y-4 text-base md:text-[18px] text-body leading-[1.65] mt-6">
              <p>Вы могли привыкнуть к человеку, совместным планам, привычному образу жизни и ощущению близости.</p>
              <p>Когда отношения заканчиваются, приходится справляться не только с потерей близкого человека, но и с изменением привычной жизни.</p>
              <p>Иногда самостоятельно справиться с этими переживаниями бывает трудно.</p>
            </div>
          </div>
        </section>

        {/* 4. Чем поможет психолог? */}
        <section id="help" className="help-section relative overflow-hidden bg-paper py-14 md:py-24 scroll-mt-4 md:scroll-mt-20">
          <div className="w-full max-w-[1160px] mx-auto px-6">
            <div className="text-center max-w-[700px] mx-auto">
              <h2 className="text-[32px] md:text-[52px] leading-[1.2] my-3 md:my-6">
                Чем поможет психолог?
              </h2>
            </div>
            <div className="mt-10 space-y-3.5 max-w-[760px] mx-auto">
              {helpDirections.map((text, i) => (
                <article
                  key={text}
                  className={`help-item flex items-center gap-4 md:gap-5 bg-cream p-5 md:p-6 border border-line rounded-[3px] reveal reveal-delay-${(i % 4) + 1}`}
                >
                  <span className="flex h-11 w-11 md:h-12 md:w-12 shrink-0 items-center justify-center rounded-full bg-sage font-sans text-base font-bold tabular-nums text-deep">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-base md:text-[18px] leading-[1.5] m-0">{text}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Как проходит консультация? */}
        <section id="consultation" className="steps-section relative overflow-hidden py-14 md:py-24 scroll-mt-4 md:scroll-mt-20">
          <div className="w-full max-w-[1160px] mx-auto px-6">
            <div className="text-center max-w-[700px] mx-auto">
              <h2 className="text-[32px] md:text-[52px] leading-[1.2] my-3 md:my-6">
                Как проходит консультация?
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-10">
              {steps.map((s, i) => (
                <article
                  key={s.num}
                  className={`step-card bg-paper p-6 md:p-7 border-t-2 border-olive reveal reveal-delay-${i + 1}`}
                >
                  <div className="flex items-center gap-3 mb-2.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage font-sans text-base font-bold tabular-nums text-deep leading-none">
                      {s.num}
                    </span>
                    <h3 className="text-base md:text-[18px] leading-[1.5] m-0">{s.title}</h3>
                  </div>
                  <p className="text-base md:text-[18px] text-muted m-0 leading-[1.6]">{s.text}</p>
                </article>
              ))}
            </div>
            <p className="font-sans text-base md:text-[18px] font-medium leading-[1.6] text-deep mt-10 max-w-[700px] mx-auto text-center">
              Вам не нужно заранее готовиться к консультации или знать, с чего начать разговор.
            </p>
            <div className="text-center mt-10">
              <CTAButton variant="outline" onOpenForm={() => openFormAndTrack()}>Записаться на консультацию</CTAButton>
            </div>
          </div>
        </section>

        {/* 6. Пространство психологии — сообщество */}
        <section id="about" className="portrait-section relative overflow-hidden py-14 md:py-24 scroll-mt-4 md:scroll-mt-20">
          <div className="w-full max-w-[1160px] mx-auto px-6 grid md:grid-cols-[0.85fr_1.15fr] gap-8 md:gap-[7%] items-center">
            <div className="image-frame h-[340px] md:h-[500px] bg-[#bedede] overflow-hidden">
              <img
                src={communityImg}
                alt="Женщина на скамье у спокойного пейзажа"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-[32px] md:text-[52px] leading-[1.2] my-3 md:my-6">
                Пространство психологии
              </h2>
              <p className="text-base md:text-[18px] text-muted mb-4 leading-[1.6]">
                Мы помогаем людям получить психологическую поддержку, когда в жизни становится непросто.
                Вы можете говорить о своих чувствах открыто, без страха осуждения.
              </p>
              <div className="space-y-3">
                {principles.map((p) => (
                  <div key={p.text} className="flex items-start gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sage text-deep mt-0.5">
                      <p.icon className="w-4 h-4" strokeWidth={1.5} />
                    </span>
                    <span className="text-base md:text-[18px] text-muted leading-[1.6]">{p.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. Стоимость консультации */}
        <section id="price" className="price-section relative overflow-hidden py-14 md:py-24 scroll-mt-4 md:scroll-mt-20">
          <div className="w-full max-w-[760px] mx-auto px-6 text-center">
            <div className="mt-8 p-8 md:p-12 bg-paper border border-line shadow-[0_22px_65px_#0a3d3c18] reveal">
              <div className="font-sans font-bold tabular-nums tracking-[-0.02em] text-[30px] md:text-[64px] leading-[1.2] text-deep my-4">
                1 500 ₽
              </div>
              <p className="font-sans text-2xl md:text-2xl font-semibold text-ink mb-2">
                Индивидуальная онлайн-консультация с психологом
              </p>
              <p className="text-base md:text-[18px] text-muted mb-7">
                Продолжительность — 60 минут.
              </p>
              <CTAButton onOpenForm={() => openFormAndTrack()}>Записаться на консультацию</CTAButton>
            </div>
            <div id="guarantee" className="mt-6 flex gap-4 text-left bg-sage p-7 md:p-8 items-start scroll-mt-4 md:scroll-mt-20">
              <ShieldCheck className="w-8 h-8 text-deep shrink-0 mt-1" />
              <div>
                <h3 className="text-[22px] md:text-[28px] leading-[1.3] mb-3">Гарантия возврата денег</h3>
                <p className="text-base md:text-[16px] text-muted m-0 leading-[1.6]">
                  Если после консультации вы почувствуете, что она не была для вас полезной, мы вернём стоимость консультации.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Как записаться на консультацию? */}
        <section id="booking" className="soft-section relative overflow-hidden bg-cream py-14 md:py-24 scroll-mt-4 md:scroll-mt-20">
          <div className="w-full max-w-[900px] mx-auto px-6">
            <div className="text-center">
              <h2 className="text-[32px] md:text-[52px] leading-[1.2] my-3 md:my-6">
                Как записаться на консультацию?
              </h2>
            </div>
            <div className="grid sm:grid-cols-3 gap-3.5 mt-10">
              {applySteps.map((s, i) => (
                <div
                  key={s.num}
                  className={`bg-paper p-6 md:p-7 border border-line reveal reveal-delay-${i + 1}`}
                >
                  <div className="flex flex-col gap-2">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage font-sans text-base font-bold tabular-nums text-deep leading-none">
                      {s.num}
                    </span>
                    <h3 className="text-base md:text-[18px] leading-[1.5] m-0">{s.title}</h3>
                    <p className="text-base md:text-[18px] text-muted m-0 leading-[1.6]">{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-10">
              <CTAButton onOpenForm={() => openFormAndTrack()}>Записаться на консультацию</CTAButton>
            </div>
          </div>
        </section>

        {/* 9. Финальный экран */}
        <section className="final-section bg-deep text-white py-14 md:py-20">
          <div className="w-full max-w-[1160px] mx-auto px-6 grid md:grid-cols-[1.15fr_0.85fr] gap-8 md:gap-[7%] items-center">
            <div>
              <Eyebrow className="text-leaf">Ваш следующий шаг</Eyebrow>
              <h2 className="text-[32px] md:text-[52px] leading-[1.2] my-3 md:my-6 text-white">
                Необязательно переживать расставание в одиночку
              </h2>
              <p className="text-base md:text-[18px] text-[#b8d8d8] mb-7 max-w-[520px] leading-[1.6]">
                Если вам трудно отпустить прошлое и справиться с душевной болью, вы можете обратиться за профессиональной психологической помощью.
              </p>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-2 text-base md:text-[18px] text-[#b8d8d8] mb-7">
                <span className="inline-flex items-center gap-1.5">
                  Онлайн · 60 минут · 1 500 ₽
                </span>
              </div>
              <CTAButton
                variant="outline"
                className="border-white text-white hover:bg-white hover:!text-deep"
                onOpenForm={() => openFormAndTrack()}
              >
                Записаться на консультацию
              </CTAButton>
            </div>
            <div className="image-frame h-[300px] md:h-[420px] bg-[#0a3d3c] overflow-hidden">
              <img
                src={finalImg}
                alt="Женщина идёт по осеннему парку в мягком свете"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-darkdeep text-[#8db8b8] text-[13px] md:text-[13px] py-6 pb-28">
        <div className="w-full max-w-[1160px] mx-auto px-6">
          <div className="flex flex-nowrap items-center gap-2 mb-4">
            <a
              href="https://t.me/prostranstvo_psihologii"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center justify-center gap-1.5 no-underline bg-sage/10 hover:bg-deep hover:text-white text-[#b8d8d8] border border-[#8db8b8]/30 px-2 py-2 text-[12px] md:px-3 md:py-1.5 md:text-[12px] font-bold tracking-[0.02em] rounded-[3px] transition-all duration-200 whitespace-nowrap"
            >
              <Send className="w-3.5 h-3.5 md:w-3.5 md:h-3.5 shrink-0" strokeWidth={1.5} />
              <span>Написать в Telegram</span>
            </a>
            <a
              href={MAX_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center justify-center gap-1.5 no-underline bg-sage/10 hover:bg-deep hover:text-white text-[#b8d8d8] border border-[#8db8b8]/30 px-2.5 py-2 text-[12px] md:px-3 md:py-1.5 md:text-[12px] font-bold tracking-[0.02em] rounded-[3px] transition-all duration-200 whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5 md:w-3.5 md:h-3.5 shrink-0" strokeWidth={1.5} />
              <span>Написать в MAX</span>
            </a>
          </div>
          <div className="flex flex-col gap-2">
            <span>© Пространство психологии</span>
            <span>Консультация психолога · 60 минут онлайн · 1 500 ₽</span>
          </div>
        </div>
      </footer>

      <div
        className={`fixed left-3 right-3 bottom-[60px] md:left-auto md:right-6 md:bottom-[72px] z-40 flex items-stretch gap-2 transition-all duration-300 ${
          showSticky
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none md:opacity-100 md:translate-y-0 md:pointer-events-auto"
        }`}
      >
        <button
          type="button"
          onClick={() => openFormAndTrack()}
          aria-label="Записаться на консультацию"
          data-event="telegram-click"
          className="flex-1 inline-flex items-center justify-center gap-2 cursor-pointer bg-cream text-deep hover:bg-white px-3 py-2 md:px-5 md:py-3.5 text-[14px] md:text-[16px] font-bold tracking-[0.045em] rounded-[3px] shadow-[0_8px_30px_#0a3d3c50] ring-1 ring-deep/30 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep"
        >
          <Send className="w-4 h-4 shrink-0" />
          Записаться на консультацию
          <ArrowUpRight className="w-4 h-4 shrink-0" />
        </button>
        <a
          href={MAX_LINK}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Написать в MAX"
          className="md:hidden shrink-0 inline-flex items-center justify-center gap-1.5 bg-deep hover:bg-ink text-white px-3 py-2 text-[14px] font-bold tracking-[0.045em] rounded-[3px] shadow-[0_8px_30px_#0a3d3c50] ring-1 ring-deep/30 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep"
        >
          <MessageCircle className="w-4 h-4" />
          MAX
        </a>
      </div>

      <BookingModal open={formOpen} onClose={() => setFormOpen(false)} />

      {/* Analytics: Meta Pixel — PageView in index.html, ViewContent on load, Lead on form open (NOT Purchase). */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
        if (typeof fbq !== 'undefined') {
          fbq('track', 'ViewContent', { content_name: 'Rasstavanie', value: 1500, currency: 'RUB' });
        }
      `,
        }}
      />
    </div>
  );
}

export default AppRasstavanie;
