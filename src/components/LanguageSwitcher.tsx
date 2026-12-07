import { useLang } from "@/i18n/LanguageProvider";

export const LanguageSwitcher = ({
  className = "",
  light = false,
  darkActive = false,
}: {
  className?: string;
  light?: boolean;
  darkActive?: boolean;
}) => {
  const { lang, setLang } = useLang();

  const pillContainer = light
    ? "border-white/25 bg-black/35 backdrop-blur-md"
    : "border-border bg-card/80";

  const activeCls = light
    ? "bg-white text-foreground font-semibold shadow-xs"
    : darkActive
      ? "bg-foreground text-background font-semibold"
      : "bg-gold text-white font-semibold";

  const idleCls = light
    ? "text-white/90 hover:text-amber-200"
    : "text-foreground/75 hover:text-gold";

  return (
    <div
      className={`inline-flex items-center rounded-full border p-0.5 text-[11px] ${pillContainer} ${className}`}
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        className={`min-h-[30px] min-w-[36px] rounded-full px-2.5 py-1 transition-colors ${
          lang === "en" ? activeCls : idleCls
        }`}
        aria-label="English"
        aria-pressed={lang === "en"}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("ka")}
        className={`min-h-[30px] min-w-[38px] rounded-full px-2.5 py-1 transition-colors ${
          lang === "ka" ? activeCls : idleCls
        }`}
        aria-label="ქართული"
        aria-pressed={lang === "ka"}
        lang="ka"
      >
        ქარ
      </button>
    </div>
  );
};
