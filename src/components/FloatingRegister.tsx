import { useLocation } from "react-router-dom";
import { CalendarPlus } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { translations as T } from "@/i18n/translations";

export const FloatingRegister = () => {
  const { t } = useLang();
  const { pathname } = useLocation();

  const handleClick = () => {
    window.dispatchEvent(new CustomEvent("open-registration", { detail: {} }));
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={t(T.nav.floatingRegister)}
      className={`hidden md:inline-flex fixed bottom-5 left-5 sm:bottom-6 sm:left-6 z-40 items-center gap-1.5 sm:gap-2 h-9 sm:h-10 pl-2.5 sm:pl-3 pr-3 sm:pr-4 rounded-full text-[10px] sm:text-[11px] uppercase tracking-[0.18em] font-medium transition-all hover:-translate-y-0.5 active:translate-y-0 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/40`}
      style={{
        background: "hsl(0 0% 100% / 0.75)",
        border: "1px solid hsl(var(--gold) / 0.3)",
        color: "hsl(var(--gold))",
        backdropFilter: "blur(14px) saturate(140%)",
        WebkitBackdropFilter: "blur(14px) saturate(140%)",
        boxShadow: "0 6px 24px -8px hsl(24 18% 16% / 0.12)",
      }}
    >
      <CalendarPlus size={15} strokeWidth={1.8} />
      <span className="hidden sm:inline">{t(T.nav.floatingRegister)}</span>
    </button>
  );
};
