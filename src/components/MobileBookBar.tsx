import { Link, useLocation } from "react-router-dom";
import { Calculator, Compass, MessageCircle } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { siteConfig } from "@/data/tours";

export const MobileBookBar = () => {
  const { t } = useLang();
  const { pathname } = useLocation();
  if (pathname === "/meridian" || pathname.startsWith("/admin")) return null;

  const tourMatch = pathname.match(/^\/tours\/([^/]+)/);
  const tourSlug = tourMatch?.[1];

  const handlePriceJump = () => {
    const calc = document.getElementById("price-calculator");
    if (calc) {
      calc.scrollIntoView({ behavior: "smooth", block: "start" });
      return true;
    }
    return false;
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 backdrop-blur-md px-3 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.18)] md:hidden">
      <div className="grid grid-cols-2 gap-2">
        {tourSlug ? (
          <Link
            to={`/book?tour=${tourSlug}`}
            onClick={(e) => {
              if (handlePriceJump()) e.preventDefault();
            }}
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-gold px-3 text-xs font-semibold text-white shadow-sm active:opacity-90"
          >
            <Calculator size={15} />
            {t({ en: "Price & Book", ka: "ფასი / დაჯავშნა" })}
          </Link>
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
          href={siteConfig.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-foreground px-3 text-xs font-semibold text-background active:opacity-90"
        >
          <MessageCircle size={15} />
          {t({ en: "WhatsApp", ka: "WhatsApp" })}
        </a>
      </div>
    </div>
  );
};
