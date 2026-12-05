import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { MessageCircle, Phone } from "lucide-react";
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

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    tour: preselectedTour,
    dates: "",
    guests: "2",
    notes: "",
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.consent) return;
    const found = validateBooking(form);
    setErrors(found);
    if (Object.keys(found).length) return;
    setSending(true);
    const tourName = selectedTour ? localizeTour(selectedTour, lang).title : form.tour;
    const url = buildWhatsAppUrl(siteConfig.whatsapp, buildBookingMessage(form, tourName, siteConfig.name));
    window.open(url, "_blank", "noopener,noreferrer");
    toast.info(t(T.booking.success), { duration: 10000 });
    setSending(false);
  };

  return (
    <div className="pt-28 pb-24">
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
        </Reveal>

        <Reveal delay={100}>
          <form noValidate onSubmit={handleSubmit} className="mt-12 bg-card border border-gold/15 rounded-sm p-5 sm:p-8 space-y-6">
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
                <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{t(T.booking.phone)}</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="mt-2 w-full bg-background border border-gold/20 rounded-sm px-4 py-3 min-h-[44px] text-ivory text-sm focus:outline-none focus:border-gold"
                />
                <Err k="contact" />
              </div>
            </div>

            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{t(T.booking.email)}</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-2 w-full bg-background border border-gold/20 rounded-sm px-4 py-3 min-h-[44px] text-ivory text-sm focus:outline-none focus:border-gold"
              />
                <Err k="email" />
            </div>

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
                <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{t(T.booking.date)}</label>
                <input
                  placeholder={lang === "ka" ? "მაგ. 15-22 ივლისი" : "e.g. July 15-22"}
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
                  value={form.guests}
                  onChange={(e) => setForm({ ...form, guests: e.target.value })}
                  className="mt-2 w-full bg-background border border-gold/20 rounded-sm px-4 py-3 min-h-[44px] text-ivory text-sm focus:outline-none focus:border-gold"
                />
                <Err k="guests" />
              </div>
            </div>

            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{t(T.booking.notes)}</label>
              <textarea
                rows={4}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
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

            <button type="submit" disabled={sending || !form.consent} className="btn-gold w-full">
              {t(T.booking.submit)}
            </button>

            <div className="flex flex-wrap gap-4 justify-center pt-4 border-t border-gold/10">
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 text-gold text-sm hover:underline"
              >
                <MessageCircle size={14} /> {t(T.booking.whatsapp)}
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
