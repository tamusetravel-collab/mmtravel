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

const CERTIFICATION_LOGOS = [
  {
    id: "ifmga",
    name: "IFMGA",
    logo: "/images/certifications/ifmga-logo.png",
    href: "https://ifmga.info/",
    alt: "IFMGA - International Federation of Mountain Guides Associations",
    role: { en: "Mountaineering & Ski Tour", ka: "სამთო ექსპედიციები და სკიტური" },
  },
  {
    id: "gmga",
    name: "GMGA",
    logo: "/images/certifications/gmga-logo.png",
    href: "https://gmga.info/",
    alt: "GMGA - Georgian Mountain Guides Association",
    role: { en: "Trekking & Overland", ka: "ტრეკინგი და ოვერლენდი" },
  },
  {
    id: "irf",
    name: "IRF",
    logo: "/images/certifications/irf-logo.png",
    href: "https://internationalrafting.com/",
    alt: "IRF - International Rafting Federation",
    role: { en: "Whitewater Rafting", ka: "რაფტინგი" },
  },
] as const;

export const Footer = () => {
  const { t, lang } = useLang();
  return (
    <footer className="mt-0 border-t border-border bg-secondary">
      <div className="container-luxe py-12 md:py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
        <div className="sm:col-span-2 md:col-span-1">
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
                <Link to={`/tours/${tour.slug}`} className="hover:text-gold leading-snug block">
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
              <a href={`mailto:${siteConfig.email}`} className="text-xs sm:text-sm break-words hover:text-gold">
                {siteConfig.email}
              </a>
            </li>
            <li className="text-muted-foreground">{t(T.contact.hours)}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/80 bg-background/40">
        <div className="container-luxe py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="eyebrow">
              {t({ en: "Certified Guiding Standards", ka: "სერტიფიცირებული გიდების სტანდარტი" })}
            </p>
            <p className="mt-1 text-xs text-muted-foreground max-w-sm">
              {t({
                en: "International mountaineering, trekking, and whitewater safety accreditations.",
                ka: "საერთაშორისო სამთო, საფეხმავლო და საწყლოსნო უსაფრთხოების აკრედიტაციები.",
              })}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {CERTIFICATION_LOGOS.map((cert) => (
              <a
                key={cert.id}
                href={cert.href}
                target="_blank"
                rel="noopener noreferrer"
                title={cert.alt}
                className="group flex items-center gap-3 rounded-xl border border-border bg-card/80 px-3.5 py-2.5 transition-all hover:border-gold/50 hover:shadow-sm"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-1.5 shadow-xs">
                  <img
                    src={cert.logo}
                    alt={cert.alt}
                    loading="lazy"
                    width={48}
                    height={48}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </span>
                <span className="text-left leading-tight">
                  <span className="block text-xs font-semibold tracking-[0.14em] text-foreground group-hover:text-gold transition-colors">
                    {cert.name}
                  </span>
                  <span className="mt-0.5 block text-[11px] text-muted-foreground">
                    {t(cert.role)}
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-border pb-20 md:pb-0">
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
