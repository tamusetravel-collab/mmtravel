import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { CalendarPlus } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { translations as T } from "@/i18n/translations";

const HIDDEN_PATHS = ["/book", "/contact", "/meridian", "/auth"];

export const FloatingRegister = () => {
  const { t } = useLang();
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);

  const hiddenRoute =
    HIDDEN_PATHS.includes(pathname) || pathname.startsWith("/admin");

  useEffect(() => {
    if (hiddenRoute) {
      setVisible(false);
      return;
    }
    const update = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const distanceFromBottom = docHeight - (y + window.innerHeight);
      // Only show mid-page: after hero, and hide before reaching the footer
      setVisible(y > 420 && distanceFromBottom > 420);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [hiddenRoute, pathname]);

  if (hiddenRoute || !visible) return null;

  const handleClick = () => {
    window.dispatchEvent(new CustomEvent("open-registration", { detail: {} }));
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={t(T.nav.floatingRegister)}
      className="hidden lg:inline-flex fixed bottom-6 left-6 z-40 items-center gap-2 h-10 pl-3.5 pr-4 rounded-full text-[11px] uppercase tracking-[0.18em] font-medium transition-all hover:-translate-y-0.5 active:translate-y-0 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/40"
      style={{
        background: "hsl(0 0% 100% / 0.92)",
        border: "1px solid hsl(var(--gold) / 0.35)",
        color: "hsl(var(--foreground))",
        backdropFilter: "blur(14px) saturate(140%)",
        WebkitBackdropFilter: "blur(14px) saturate(140%)",
        boxShadow: "0 8px 28px -8px hsl(24 18% 16% / 0.18)",
      }}
    >
      <CalendarPlus size={15} strokeWidth={1.8} className="text-gold" />
      <span>{t(T.nav.floatingRegister)}</span>
    </button>
  );
};
