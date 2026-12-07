import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Calendar, CheckCircle2, Mail, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { translations as T } from "@/i18n/translations";
import { siteConfig, tours } from "@/data/tours";
import { localizeTour } from "@/data/toursKa";
import { Reveal } from "@/components/Reveal";
import { Seo } from "@/components/Seo";
import { toast } from "sonner";
import { buildBookingMessage, buildWhatsAppUrl, validateBooking, type BookingErrors } from "@/lib/booking";

const Book = () => {
  const { lang, t } = useLang();
  const [params] = useSearchParams();
  const preselectedTour = params.get("tour") ?? "";
  const preselectedGuests = params.get("guests") ?? "2";
  const preselectedSummary = params.get("summary") ?? "";
  const todayIso = new Date().toISOString().split("T")[0];

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    tour: preselectedTour,
    dates: "",
    guests: preselectedGuests,
    notes: preselectedSummary,
    consent: false,
  });
  const [sending, setSending] = useState(false);

  const selectedTour = tours.find((tr) => tr.slug === form.tour);

  const [errors, setErrors] = useState<BookingErrors>({});
  const errText = {
    name: t({ en: "Please enter your name", ka: "მიუთითე სახელი" }),
    contact: t({ en: "Enter a valid phone or email", ka: "მიუთითე სწორი ტელეფონი ან ელფოსტა" }),
    email: t({ en: "Enter a valid email", ka: "მიუთითე სწორი ელფოსტა" }),
    tour: t({ en: "Please select a tour", ka: "აირჩიე ტური" }),
    guests: t({ en: "Enter number of people (1-50)", ka: "მიუთითე მონაწილეების რაოდენობა (1-50)" }),
  };
  const Err = ({ k }: { k: keyof BookingErrors }) =>
    errors[k] ? <p role="alert" className="mt-1.5 text-xs text-destructive">{errText[k]}</p> : null;

  const validateAndPrepare = () => {
    if (!form.consent) {
      toast.error(
        t({
          en: "Please tick the confirmation checkbox before sending.",
          ka: "გაგზავნამდე გთხოვთ მონიშნოთ თანხმობის ველი.",
        }),
      );
      return null;
    }
    const found = validateBooking(form);
    setErrors(found);
    if (Object.keys(found).length) return null;
    const tourName = selectedTour ? localizeTour(selectedTour, lang).title : form.tour;
    const message = buildBookingMessage(form, tourName, siteConfig.name);
    return { tourName, message };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const prepared = validateAndPrepare();
    if (!prepared) return;
    setSending(true);
    const url = buildWhatsAppUrl(siteConfig.whatsapp, prepared.message);
    window.open(url, "_blank", "noopener,noreferrer");
    toast.info(t(T.booking.success), { duration: 10000 });
    setSending(false);
  };

  const handleEmailSubmit = () => {
    const prepared = validateAndPrepare();
    if (!prepared) return;
    const subject = `Tour Inquiry: ${prepared.tourName} (${form.guests} guests)`;
    const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(prepared.message)}`;
    window.location.href = mailto;
    toast.info(
      t({
        en: "Your email app is opening with your trip details ready to send.",
        ka: "თქვენი ელფოსტის პროგრამა იხსნება შევსებული მოთხოვნით.",
      }),
      { duration: 8000 },
    );
  };

  return (
    <div className="pt-24 md:pt-28 pb-16">
      <Seo
        title={t({
          en: "Book a Tour | MM Travel Georgia",
          ka: "ტურის დაჯავშნა | MM Travel Georgia",
        })}
        description={t({
          en: "Request your private tour in Georgia - tell us the tour, dates and group size and we will confirm the details.",
          ka: "დაჯავშნე ინდივიდუალური ტური საქართველოში - მიუთითე ტური, თარიღები და მოგზაურების რაოდენობა.",
        })}
        path="/book"
        locale={lang === "ka" ? "ka_GE" : "en_US"}
      />
      <div className="container-luxe max-w-2xl">
        <Reveal>
          <p className="eyebrow mb-4">{t(T.nav.book)}</p>
          <h1 className="font-serif text-3xl md:text-5xl text-ivory leading-tight break-words">{t(T.booking.title)}</h1>
          <p className="mt-4 text-muted-foreground">{t(T.booking.subtitle)}</p>

          <div className="mt-6 grid sm:grid-cols-3 gap-3 text-xs text-foreground/80">
            <div className="flex items-center gap-2 rounded-xl border border-gold/20 bg-card px-3.5 py-2.5">
              <CheckCircle2 size={14} className="shrink-0 text-gold" />
              <span>{t({ en: "No prepayment to inquire", ka: "წინასწარი გადახდის გარეშე" })}</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-gold/20 bg-card px-3.5 py-2.5">
              <ShieldCheck size={14} className="shrink-0 text-gold" />
              <span>{t({ en: "Direct GMGA local guides", ka: "პირდაპირ GMGA გიდებთან" })}</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-gold/20 bg-card px-3.5 py-2.5">
              <Calendar size={14} className="shrink-0 text-gold" />
              <span>{t({ en: "Flexible private dates", ka: "მოქნილი ინდივიდუალური თარიღები" })}</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <form noValidate onSubmit={handleSubmit} className="mt-8 bg-card border border-gold/15 rounded-2xl p-5 sm:p-8 space-y-6 shadow-sm">
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{t(T.booking.tour)}</label>
              <select
                value={form.tour}
                onChange={(e) => setForm({ ...form, tour: e.target.value })}
                className="mt-2 w-full bg-background border border-gold/20 rounded-sm px-4 py-3 min-h-[44px] text-ivory text-sm focus:outline-none focus:border-gold"
              >
                <option value="">{lang === "ka" ? "აირჩიე ტური" : "Select a tour"}</option>
                {tours.map((tour) => (
                  <option key={tour.slug} value={tour.slug}>
                    {localizeTour(tour, lang).title}
                  </option>
                ))}
              </select>
              <Err k="tour" />
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {t({ en: "Preferred Start Date", ka: "სასურველი დაწყების თარიღი" })}
                </label>
                <input
                  type="date"
                  min={todayIso}
                  value={form.dates}
                  onChange={(e) => setForm({ ...form, dates: e.target.value })}
                  className="mt-2 w-full bg-background border border-gold/20 rounded-sm px-4 py-3 min-h-[44px] text-ivory text-sm focus:outline-none focus:border-gold"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{t(T.booking.guests)}</label>
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={form.guests}
                  onChange={(e) => setForm({ ...form, guests: e.target.value })}
                  className="mt-2 w-full bg-background border border-gold/20 rounded-sm px-4 py-3 min-h-[44px] text-ivory text-sm focus:outline-none focus:border-gold"
                />
                <Err k="guests" />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{t(T.booking.name)}</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-2 w-full bg-background border border-gold/20 rounded-sm px-4 py-3 min-h-[44px] text-ivory text-sm focus:outline-none focus:border-gold"
                />
                <Err k="name" />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{t(T.booking.email)}</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="mt-2 w-full bg-background border border-gold/20 rounded-sm px-4 py-3 min-h-[44px] text-ivory text-sm focus:outline-none focus:border-gold"
                />
                <Err k="email" />
              </div>
            </div>

            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {t(T.booking.phone)} <span className="normal-case tracking-normal opacity-70">({t({ en: "optional if email provided", ka: "არასავალდებულოა, თუ მეილი შევსებულია" })})</span>
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="mt-2 w-full bg-background border border-gold/20 rounded-sm px-4 py-3 min-h-[44px] text-ivory text-sm focus:outline-none focus:border-gold"
              />
              <Err k="contact" />
            </div>

            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{t(T.booking.notes)}</label>
              <textarea
                rows={3}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder={t({
                  en: "Any preferences on pickup city (Tbilisi/Kutaisi), fitness level, or custom stops...",
                  ka: "სურვილები ტრანსფერის ქალაქზე, ფიზიკურ მომზადებაზე ან დამატებით გაჩერებებზე...",
                })}
                className="mt-2 w-full bg-background border border-gold/20 rounded-sm px-4 py-3 min-h-[44px] text-ivory text-sm focus:outline-none focus:border-gold resize-none"
              />
            </div>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                className="mt-1 accent-gold"
              />
              <span className="text-sm text-muted-foreground">{t(T.booking.consent)}</span>
            </label>

            <div className="grid sm:grid-cols-2 gap-3">
              <button
                type="submit"
                disabled={sending}
                className="btn-gold w-full inline-flex items-center justify-center gap-2"
              >
                <MessageCircle size={15} /> {t(T.booking.submit)}
              </button>
              <button
                type="button"
                disabled={sending}
                onClick={handleEmailSubmit}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-foreground/25 bg-background px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-foreground transition-colors hover:border-gold hover:text-gold"
              >
                <Mail size={15} /> {t({ en: "Send Inquiry by Email", ka: "გაგზავნა ელფოსტით" })}
              </button>
            </div>

            <div className="flex flex-wrap gap-5 justify-center pt-4 border-t border-gold/10">
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 text-gold text-sm hover:underline"
              >
                <MessageCircle size={14} /> {t(T.booking.whatsapp)}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex min-h-[44px] items-center gap-2 text-gold text-sm hover:underline"
              >
                <Mail size={14} /> {siteConfig.email}
              </a>
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                className="inline-flex min-h-[44px] items-center gap-2 text-gold text-sm hover:underline"
              >
                <Phone size={14} /> {t(T.booking.call)}
              </a>
            </div>
          </form>
        </Reveal>
      </div>
    </div>
  );
};

export default Book;
