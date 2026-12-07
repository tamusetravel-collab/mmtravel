import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Instagram, Facebook, MessageCircle, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { CurrencySwitcher } from "./CurrencySwitcher";
import { useLang } from "@/i18n/LanguageProvider";
import { translations as T } from "@/i18n/translations";
import { siteConfig } from "@/data/tours";
import { adventureCategories } from "@/data/adventures";

const navLinks = [
  { to: "/about", key: "about" as const },
  { to: "/adventures", key: "adventures" as const, dropdown: true },
  { to: "/checklist", key: "checklist" as const },
  { to: "/meridian", key: "meridian" as const },
  { to: "/blog", key: "blog" as const },
  { to: "/contact", key: "contact" as const },
];

export const Header = () => {
  const { t, lang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>();
  const location = useLocation();
  const isMeridian = location.pathname === "/meridian";
  const hasDarkHero =
    location.pathname === "/" ||
    location.pathname === "/adventures" ||
    isMeridian ||
    /^\/adventures\/[^/]+/.test(location.pathname) ||
    /^\/tours\/[^/]+/.test(location.pathname) ||
    /^\/blog\/[^/]+/.test(location.pathname);
  const lightPage = !hasDarkHero;

  useEffect(() => {
    const onScroll = () => {
      const hero = isMeridian ? document.getElementById("meridian-hero") : null;
      setScrolled(hero ? hero.getBoundingClientRect().bottom <= 80 : window.scrollY > 30);
    };
    const observer = new ResizeObserver(onScroll);
    const hero = document.getElementById("meridian-hero");
    if (isMeridian && hero) observer.observe(hero);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { observer.disconnect(); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, [isMeridian]);

  useEffect(() => {
    setOpen(false);
    setMenuOpen(false);
  }, [location.pathname]);

  const solid = scrolled || lightPage;
  const videoHeader = isMeridian && !solid;
  const visibleNavLinks = navLinks.filter((l) => l.key !== "meridian" || lang === "ka");

  const openMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMenuOpen(true);
  };
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMenuOpen(false), 160);
  };

  const linkClass = (isActive: boolean) =>
    `whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.12em] xl:tracking-[0.16em] transition-colors ${
      videoHeader
        ? "text-white hover:text-white/80"
        : isActive
          ? solid
            ? "text-gold"
            : "text-amber-300 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]"
          : solid
            ? "text-foreground/80 hover:text-gold"
            : "text-white hover:text-amber-300 drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)]"
    }`;

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${solid ? `${isMeridian ? "meridian-solid-nav" : "glass-nav"} py-2.5 lg:py-3` : videoHeader ? "meridian-video-nav bg-transparent py-2.5 lg:py-5" : "bg-card/95 border-b border-border/60 py-2.5 lg:border-b-0 lg:bg-transparent lg:bg-gradient-to-b lg:from-black/80 lg:via-black/45 lg:to-transparent lg:py-4"}`}>
      <div className="container-luxe flex items-center justify-between gap-4">
        <Logo light={!solid} className="hidden lg:inline-flex shrink-0" />
        <Logo light={videoHeader} className="lg:hidden shrink-0" />
        <nav className="hidden lg:flex items-center gap-4 xl:gap-6">
          {visibleNavLinks.map((l) =>
            l.dropdown ? (
              <div
                key={l.to}
                className="relative"
                onMouseEnter={openMenu}
                onMouseLeave={scheduleClose}
                onFocus={openMenu}
                onBlur={scheduleClose}
              >
                <NavLink
                  to={l.to}
                  className={({ isActive }) => `${linkClass(isActive)} inline-flex items-center gap-1.5`}
                  aria-expanded={menuOpen}
                  aria-haspopup="true"
                >
                  {t(T.nav[l.key])}
                  <ChevronDown size={12} className={`transition-transform duration-300 ${menuOpen ? "rotate-180" : ""}`} />
                </NavLink>
                <div
                  className={`absolute left-1/2 -translate-x-1/2 top-full pt-4 w-[580px] transition-all duration-300 ${
                    menuOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-2 invisible"
                  }`}
                >
                  <div className="rounded-2xl border border-border bg-card/95 backdrop-blur-xl shadow-[var(--shadow-luxe)] p-3">
                    <div className="grid grid-cols-2 gap-1">
                      {adventureCategories.map((c) => {
                        const Icon = c.icon;
                        return (
                          <Link
                            key={c.slug}
                            to={`/adventures/${c.slug}`}
                            className="group flex items-start gap-3 rounded-xl px-3 py-2.5 hover:bg-gold/10 transition-colors"
                          >
                            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border text-gold group-hover:border-gold/50 transition-colors">
                              <Icon size={15} />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-foreground group-hover:text-gold transition-colors">
                                {t(c.title)}
                              </span>
                              <span className="block text-[11px] text-muted-foreground line-clamp-1 mt-0.5">{t(c.description)}</span>
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                    <div className="mt-2 pt-2 border-t border-border/70 flex items-center justify-between px-3">
                      <Link to="/tours" className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold hover:underline">
                        {t({ en: "Browse all tours & search →", ka: "ყველა ტური და ძებნა →" })}
                      </Link>
                      <Link to="/adventures" className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground hover:text-foreground">
                        {t({ en: "All 8 categories", ka: "8 კატეგორია" })}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <NavLink key={l.to} to={l.to} className={({ isActive }) => linkClass(isActive)}>
                {t(T.nav[l.key])}
              </NavLink>
            ),
          )}
        </nav>
        <div className="hidden lg:flex items-center gap-3 xl:gap-4 shrink-0">
          <div className={`flex items-center gap-2.5 xl:gap-3 pr-1 ${solid ? "text-foreground/70" : "text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]"}`}>
            <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-gold transition-colors">
              <Instagram size={16} />
            </a>
            <a href={siteConfig.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-gold transition-colors">
              <Facebook size={16} />
            </a>
            <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="hover:text-gold transition-colors">
              <MessageCircle size={16} />
            </a>
          </div>
          <CurrencySwitcher variant="header" light={!solid} />
          <LanguageSwitcher light={!solid} />
          <Link to="/book" className="btn-gold !py-2.5 !px-4 xl:!px-5 !text-[10px] whitespace-nowrap">{t(T.nav.book)}</Link>
        </div>
        <div className="flex items-center gap-1 lg:hidden">
          <LanguageSwitcher light={videoHeader} darkActive={!videoHeader} />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className={`h-11 w-11 ${videoHeader ? "text-primary-foreground hover:bg-primary-foreground/15 hover:text-primary-foreground" : "text-foreground"}`} aria-label={t({ ka: "მენიუ", en: "Menu" })}>
                <Menu size={22} />
              </Button>
            </SheetTrigger>
            <SheetContent className="w-[min(88vw,360px)] overflow-y-auto px-5 pb-8 pt-5 [&>button]:h-11 [&>button]:w-11 [&>button]:grid [&>button]:place-items-center" aria-describedby={undefined}>
              <SheetTitle className="sr-only">{t({ ka: "მენიუ", en: "Menu" })}</SheetTitle>
              <Logo className="mb-6" />
              <nav aria-label={t({ ka: "მობილური მენიუ", en: "Mobile navigation" })} className="flex flex-col">
                {visibleNavLinks.map((l) => <div key={l.to}>
                  <NavLink to={l.to} onClick={() => setOpen(false)} className={({ isActive }) => `flex min-h-11 items-center py-2 text-sm ${isActive ? "text-gold" : "text-foreground"}`}>{t(T.nav[l.key])}</NavLink>
                  {l.dropdown && <div className="mb-2 border-l border-border pl-3">
                    {adventureCategories.map((c) => { const Icon = c.icon; return <Link key={c.slug} to={`/adventures/${c.slug}`} onClick={() => setOpen(false)} className="flex min-h-11 items-center gap-2.5 py-2 text-xs text-muted-foreground"><Icon size={16} className="shrink-0 text-gold" />{t(c.title)}</Link>; })}
                  </div>}
                </div>)}
              </nav>
              <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
                <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  {t({ en: "Currency", ka: "ვალუტა" })}
                </span>
                <CurrencySwitcher variant="inline" />
              </div>
              <Button asChild className="mt-5 min-h-12 w-full"><Link to="/book" onClick={() => setOpen(false)}>{t(T.nav.book)}</Link></Button>
              <div className="mt-6 flex items-center gap-3 border-t border-border pt-4 text-foreground">
                <Button asChild variant="ghost" size="icon" className="h-11 w-11"><a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={18} /></a></Button>
                <Button asChild variant="ghost" size="icon" className="h-11 w-11"><a href={siteConfig.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook size={18} /></a></Button>
                <Button asChild variant="ghost" size="icon" className="h-11 w-11"><a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><MessageCircle size={18} /></a></Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

    </header>
  );
};
