import { useEffect } from "react";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import { ymHit } from "./metrika";

export function ThankYouPage() {
  useEffect(() => {
    ymHit(window.location.href, document.title);
    if (typeof fbq !== "undefined") {
      fbq("trackCustom", "ThankYouPageVisit", { content_name: "Rasstavanie" });
    }
  }, []);

  return (
    <div className="min-h-screen bg-bg text-ink flex flex-col">
      <header className="border-b border-line bg-paper/90 py-3">
        <div className="w-full max-w-[1160px] mx-auto px-4 md:px-6 flex items-center gap-3">
          <span className="flex h-9 w-9 md:h-10 md:w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-sage">
            <img
              src="/images/Минималистичныи_зеленыи_логотип_с_лотосом.webp"
              alt="Логотип Пространства психологии"
              className="logo-mark h-full w-full object-cover"
            />
          </span>
          <span className="font-sans text-lg md:text-xl font-bold leading-tight">Пространство психологии</span>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-[640px] text-center bg-paper border border-line shadow-[0_22px_65px_#0a3d3c18] rounded-[6px] p-8 md:p-14">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sage text-deep">
            <CheckCircle2 className="h-9 w-9" strokeWidth={1.5} />
          </span>
          <h1 className="text-[30px] md:text-[42px] leading-[1.2] my-5">Спасибо! Ваша заявка принята.</h1>
          <p className="text-base md:text-[18px] text-muted leading-[1.65] mb-8">
            Мы свяжемся с вами выбранным способом, чтобы согласовать удобное время консультации.
          </p>
          <a
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-deep hover:bg-ink text-white no-underline px-7 py-4 text-base font-bold tracking-[0.045em] rounded-[3px] transition-all duration-200 hover:-translate-y-0.5"
          >
            <ArrowLeft className="w-4 h-4" />
            Вернуться на сайт
          </a>
        </div>
      </main>

      <footer className="bg-darkdeep text-[#8db8b8] text-[13px] py-5">
        <div className="w-full max-w-[1160px] mx-auto px-6">© Пространство психологии</div>
      </footer>
    </div>
  );
}
