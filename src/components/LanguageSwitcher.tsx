import { useLang } from "@/i18n/LanguageProvider";
import { Button } from "@/components/ui/button";

export const LanguageSwitcher = ({ className = "", light = false, darkActive = false }: { className?: string; light?: boolean; darkActive?: boolean }) => {
  const { lang, setLang } = useLang();
  const idle = light ? "text-primary-foreground/90 hover:text-primary-foreground" : "text-foreground hover:text-foreground";
  return (
    <div className={`inline-flex items-center text-[11px] tracking-[0.24em] ${className}`}>
      <Button variant="ghost" size="sm"
        onClick={() => setLang("en")}
        className={`h-11 min-w-11 px-2 py-1 font-normal tracking-normal transition-colors ${lang === "en" ? (darkActive ? "font-semibold text-foreground" : "text-gold") : idle}`}
        aria-label="English"
        aria-pressed={lang === "en"}
      >
        EN
      </Button>
      <span className={darkActive ? "text-muted-foreground" : "text-gold/40"}>/</span>
      <Button variant="ghost" size="sm"
        onClick={() => setLang("ka")}
        className={`h-11 min-w-11 px-2 py-1 font-normal tracking-normal transition-colors ${lang === "ka" ? (darkActive ? "font-semibold text-foreground" : "text-gold") : idle}`}
        aria-label="ქართული"
        aria-pressed={lang === "ka"}
        lang="ka"
      >
        ქარ
      </Button>
    </div>
  );
};
