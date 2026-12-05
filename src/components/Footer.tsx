import { Link } from "react-router-dom";
import { Phone, Mail, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLang } from "@/i18n/LanguageProvider";
import { translations as T } from "@/i18n/translations";
import { siteConfig, tours } from "@/data/tours";
import { localizeTour } from "@/data/toursKa";

const featuredLinks = tours.slice(0, 4);

/* Exact social profiles, shown as understated text links in the footer. */
export const FOOTER_SOCIAL_LINKS = [
  { href: "https://www.instagram.com/mmtravelgeorgia/", label: "Instagram - @mmtravelgeorgia" },
  { href: "https://www.facebook.com/mtanimaghalni", label: "Facebook - Mtani Maghalni" },
];

export const Footer = () => {
  const { t, lang } = useLang();
  return (
    <footer className="mt-32 border-t border-border bg-secondary">
      <div className="container-luxe py-16 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2 md:col-span-1">
          <Logo />
          <p className="mt-6 text-sm text-muted-foreground max-w-xs">{t(T.footer.tagline)}</p>
          <div className="mt-6 flex flex-col items-start gap-1 text-sm text-foreground/70">
            {FOOTER_SOCIAL_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            {siteConfig.whatsapp && (
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center transition-colors hover:text-foreground"
              >
                WhatsApp
              </a>
            )}
          </div>
        </div>
        <div>
          <p className="eyebrow mb-4">{t(T.nav.adventures)}</p>
          <ul className="space-y-2 text-sm text-foreground/75">
            {featuredLinks.map((tour) => (
              <li key={tour.slug}>
                <Link to={`/tours/${tour.slug}`} className="hover:text-gold line-clamp-1">
                  {localizeTour(tour, lang).title}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/adventures" className="hover:text-gold">
                {t({ en: "All tours", ka: "ყველა ტური" })}
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4">{t({ en: "Explore", ka: "გაიცანი" })}</p>
          <ul className="space-y-2 text-sm text-foreground/75">
            <li>
              <Link to="/about" className="hover:text-gold">
                {t(T.nav.about)}
              </Link>
            </li>
            <li>
              <Link to="/adventures" className="hover:text-gold">
                {t(T.nav.destinations)}
              </Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-gold">
                {t(T.nav.blog)}
              </Link>
            </li>
            <li>
              <Link to="/book" className="hover:text-gold">
                {t(T.nav.book)}
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-gold">
                {t(T.nav.contact)}
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4">{t(T.nav.contact)}</p>
          <ul className="space-y-3 text-sm text-foreground/75">
            <li className="flex items-center gap-2">
              <Phone size={14} className="text-gold shrink-0" />
              <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="hover:text-gold">
                {siteConfig.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle size={14} className="text-gold shrink-0" />
              <a href={siteConfig.whatsapp} target="_blank" rel="noreferrer" className="hover:text-gold">
                WhatsApp
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={14} className="text-gold shrink-0" />
              <a href={`mailto:${siteConfig.email}`} className="min-w-0 break-all hover:text-gold">
                {siteConfig.email}
              </a>
            </li>
            <li className="text-muted-foreground">{t(T.contact.hours)}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-luxe py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. {t(T.footer.rights)}
          </p>
          <LanguageSwitcher />
        </div>
      </div>
    </footer>
  );
};
