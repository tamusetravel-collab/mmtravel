import { useState } from "react";
import { Phone, Mail, MessageCircle, MapPin, Clock } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { translations as T } from "@/i18n/translations";
import { siteConfig } from "@/data/tours";
import { Reveal } from "@/components/Reveal";
import { Seo } from "@/components/Seo";
import { destinationImages } from "@/data/images";
import { TourImage } from "@/components/TourImage";
import { toast } from "sonner";

const Contact = () => {
  const { lang, t } = useLang();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    );
    window.open(
      `${siteConfig.whatsapp}?text=${body}`,
      "_blank",
    );
    toast.success(t(T.booking.success));
    setForm({ name: "", email: "", message: "" });
    setSending(false);
  };

  return (
    <div className="pt-28 pb-24">
      <Seo
        title={t({
          en: "Contact MM Travel Georgia | Plan Your Adventure",
          ka: "კონტაქტი | MM Travel Georgia",
        })}
        description={t({
          en: "Get in touch with MM Travel Georgia to plan your trekking, overland or cultural adventure. WhatsApp, phone and email.",
          ka: "დაგვიკავშირდი ტურის დასაგეგმად - WhatsApp, ტელეფონი ან ელფოსტა.",
        })}
        path="/contact"
        locale={lang === "ka" ? "ka_GE" : "en_US"}
      />
      <div className="container-luxe">
        <Reveal>
          <p className="eyebrow mb-4">{t(T.nav.contact)}</p>
          <h1 className="font-serif text-4xl md:text-6xl text-ivory leading-tight">{t(T.contact.title)}</h1>
          <p className="mt-4 text-muted-foreground max-w-xl">{t(T.contact.subtitle)}</p>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-2 gap-14">
          <Reveal>
            <div className="space-y-8">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-gold/15">
                <TourImage
                  src={destinationImages.contact}
                  alt={t({ en: "Welcome to Georgia", ka: "კეთილი იყოს თქვენი მობრძანება საქართველოში" })}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  width={836}
                  height={627}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="text-gold shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-serif text-xl text-ivory">{t(T.contact.address)}</p>
                  <p className="text-muted-foreground text-sm mt-1">{siteConfig.name}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="text-gold shrink-0 mt-1" size={20} />
                <p className="text-ivory/80">{t(T.contact.hours)}</p>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="text-gold shrink-0 mt-1" size={20} />
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="text-ivory hover:text-gold font-serif text-xl">
                  {siteConfig.phone}
                </a>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="text-gold shrink-0 mt-1" size={20} />
                <a href={`mailto:${siteConfig.email}`} className="text-ivory hover:text-gold">
                  {siteConfig.email}
                </a>
              </div>
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="btn-gold inline-flex items-center gap-2"
              >
                <MessageCircle size={16} />
                {t(T.booking.whatsapp)}
              </a>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <form onSubmit={handleSubmit} className="bg-card border border-gold/15 rounded-sm p-8 space-y-6">
              <p className="eyebrow">{t(T.contact.sendMessage)}</p>
              <div>
                <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{t(T.booking.name)}</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-2 w-full bg-background border border-gold/20 rounded-sm px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{t(T.booking.email)}</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-2 w-full bg-background border border-gold/20 rounded-sm px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{t(T.contact.yourMessage)}</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-2 w-full bg-background border border-gold/20 rounded-sm px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold resize-none"
                />
              </div>
              <button type="submit" disabled={sending} className="btn-gold w-full">
                {t(T.contact.send)}
              </button>
              <p className="text-xs text-muted-foreground text-center">
                {lang === "ka" ? "შეტყობინება გაიგზავნება WhatsApp-ით" : "Message will open in WhatsApp"}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </div>
  );
};

export default Contact;
