import { Link, useLocation, useNavigate } from "react-router-dom";
import { Calculator, Compass, MessageCircle } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { getTourBySlug, siteConfig } from "@/data/tours";
import { localizeTour } from "@/data/toursKa";
import { buildWhatsAppUrl } from "@/lib/booking";

export const MobileBookBar = () => {
  const { t, lang } = useLang();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  if (pathname === "/meridian" || pathname.startsWith("/admin")) return null;

  const tourMatch = pathname.match(/^\/tours\/([^/]+)/);
  const tourSlug = tourMatch?.[1];
  const activeTour = tourSlug ? getTourBySlug(tourSlug) : undefined;
  const activeTitle = activeTour ? localizeTour(activeTour, lang).title : "";

  const whatsappHref = activeTitle
    ? buildWhatsAppUrl(
        siteConfig.whatsapp,
        lang === "ka"
          ? `გამარჯობა MM Travel! მაინტერესებს ტური: ${activeTitle}`
          : `Hello MM Travel! I am interested in this tour: ${activeTitle}`,
      )
    : siteConfig.whatsapp;

  const handlePriceJump = () => {
    const calc = document.getElementById("price-calculator");
    if (calc) {
      const top = calc.getBoundingClientRect().top + window.scrollY - 122;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      return;
    }
    if (tourSlug) navigate(`/book?tour=${tourSlug}`);
  };

  return (
    <div className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 backdrop-blur-md px-3 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.18)] md:hidden">
      <div className="grid grid-cols-2 gap-2">
        {tourSlug ? (
          <button
            type="button"
            onClick={handlePriceJump}
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-gold px-3 text-xs font-semibold text-white shadow-sm active:opacity-90"
          >
            <Calculator size={15} />
            {t({ en: "Price & Book", ka: "ფასი / დაჯავშნა" })}
          </button>
        ) : (
          <Link
            to="/tours"
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-gold px-3 text-xs font-semibold text-white shadow-sm active:opacity-90"
          >
            <Compass size={15} />
            {t({ en: "Find a Tour", ka: "ტურის არჩევა" })}
          </Link>
        )}
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-foreground px-3 text-xs font-semibold text-background active:opacity-90"
        >
          <MessageCircle size={15} />
          WhatsApp
        </a>
      </div>
    </div>
  );
};
