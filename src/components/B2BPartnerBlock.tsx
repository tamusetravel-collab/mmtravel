import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { siteConfig } from "@/data/tours";
import { buildWhatsAppUrl } from "@/lib/booking";

export const B2BPartnerBlock = () => {
  const { lang, t } = useLang();

  const waB2bHref = buildWhatsAppUrl(
    siteConfig.whatsapp,
    lang === "ka"
      ? "გამარჯობა MM Travel! გვაინტერესებს B2B / Net ჯგუფური ტარიფები (6-20 ადამიანი) და პარტნიორობა."
      : "Hello MM Travel! I am interested in B2B / Net group rates (6-20 guests) and DMC partnership in Georgia.",
  );

  const pillars = [
    {
      icon: Briefcase,
      title: {
        en: "Direct DMC / Net Group Rates (6-20 Guests)",
        ka: "პირდაპირი DMC / Net ჯგუფური ტარიფები (6-20 ადამიანი)",
      },
      body: {
        en: "Partner rates directly from our local Georgian team with zero middlemen - tailored quotes within 24 hours.",
        ka: "პირდაპირი პარტნიორული ფასები ადგილობრივი ოპერატორისგან შუამავლების გარეშე - მზა შეთავაზება 24 საათში.",
      },
    },
    {
      icon: Award,
      title: {
        en: "10+1 Tour Leader Free (FOC)",
        ka: "10+1 ტურ-ლიდერი უფასოდ (FOC)",
      },
      body: {
        en: "Bring a club, agency, or private group of 10 paying guests and your group leader travels free of charge.",
        ka: "მოიყვანეთ 10-კაციანი სალაშქრო კლუბი, კორპორატიული ან სააგენტოს ჯგუფი და ჯგუფის ლიდერი უფასოდ მგზავრობს.",
      },
    },
    {
      icon: ShieldCheck,
      title: {
        en: "Full White-Label Local Support",
        ka: "White-Label სრული მხარდაჭერა ადგილზე",
      },
      body: {
        en: "IFMGA, GMGA & IRF certified guides, 4x4 & Sprinter fleet, guesthouses, pack horses, permits, and 24/7 ground ops under your brand.",
        ka: "IFMGA, GMGA და IRF გიდები, 4x4 და მიკროავტობუსები, სასტუმროები, ბარგის ცხენები და 24/7 ლოგისტიკა თქვენი ბრენდით.",
      },
    },
  ];

  return (
    <section className="bg-secondary py-10 md:py-16">
      <div className="container-luxe">
        <div className="overflow-hidden rounded-3xl border border-gold/30 bg-foreground text-background shadow-lg">
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:p-10">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/35 bg-white/10 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-300">
                <Users size={12} />
                {t({
                  en: "For Agencies, Clubs & Group Leaders (B2B)",
                  ka: "სააგენტოების, კლუბებისა და ჯგუფებისთვის (B2B)",
                })}
              </span>
              <h2 className="mt-4 font-serif text-2xl leading-tight text-white sm:text-3xl md:text-4xl">
                {t({
                  en: "Organizing a group of 6 to 20+ travelers in Georgia?",
                  ka: "გეგმავთ 6-დან 20+ კაციან ჯგუფს საქართველოში?",
                })}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                {t({
                  en: "Work directly with a certified local Georgian adventure operator since 2009. We handle guides, 4x4 transport, mountain logistics, and custom itineraries for international travel agencies, hiking clubs, and corporate teams.",
                  ka: "ითანამშრომლეთ პირდაპირ სერტიფიცირებულ ადგილობრივ ოპერატორთან 2009 წლიდან. სრული ლოგისტიკა საერთაშორისო სააგენტოებისთვის, სალაშქრო კლუბებისა და კორპორატიული ჯგუფებისთვის.",
                })}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={waB2bHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-gold/90"
                >
                  <MessageCircle size={15} />
                  {t({ en: "Request B2B Net Rates", ka: "მოითხოვე B2B Net ფასები" })}
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:border-amber-300 hover:text-amber-300"
                >
                  {t({ en: "Contact Our Team", ka: "დაგვიკავშირდით" })}
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-1">
              {pillars.map((p) => {
                const Icon = p.icon;
                return (
                  <div
                    key={p.title.en}
                    className="flex items-start gap-3.5 rounded-2xl border border-white/12 bg-white/[0.05] p-4 sm:p-5"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-300/15 text-amber-300">
                      <Icon size={19} />
                    </span>
                    <div>
                      <h3 className="flex items-center gap-2 text-sm font-semibold text-white sm:text-base">
                        <CheckCircle2 size={14} className="shrink-0 text-amber-300 hidden sm:inline" />
                        {t(p.title)}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-white/75 sm:text-[13px]">
                        {t(p.body)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
