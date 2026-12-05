import { useLocation } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { siteConfig } from "@/data/tours";

export const MobileBookBar = () => {
  const { t } = useLang();
  const { pathname } = useLocation();
  if (pathname === "/meridian" || pathname.startsWith("/admin")) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background px-4 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] md:hidden">
      <a
        href={siteConfig.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-foreground text-sm font-medium text-background"
      >
        <MessageCircle size={16} /> {t({ en: "Book - WhatsApp", ka: "დაჯავშნა - WhatsApp" })}
      </a>
    </div>
  );
};
