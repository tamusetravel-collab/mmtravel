import { useState } from "react";
import { Phone, Mail, MessageCircle, MapPin, Clock } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { translations as T } from "@/i18n/translations";
import { siteConfig } from "@/data/tours";
import { B2BPartnerBlock } from "@/components/B2BPartnerBlock";
import { Seo } from "@/components/Seo";
import { destinationImages } from "@/data/images";
import { TourImage } from "@/components/TourImage";
import { toast } from "sonner";

const Contact = () => {
  const { lang, t } = useLang();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const buildText = () =>
    [
      `${lang === "ka" ? "სახელი" : "Name"}: ${form.name}`,
      form.email ? `${lang === "ka" ? "ელფოსტა" : "Email"}: ${form.email}` : "",
      "",
      form.message,
    ]
      .filter((l, idx) => idx === 2 || Boolean(l))
      .join("\n");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    const body = encodeURIComponent(buildText());
    window.open(`${siteConfig.whatsapp}?text=${body}`, "_blank", "noopener,noreferrer");
    toast.success(t(T.booking.success));
    setForm({ name: "", email: "", message: "" });
    setSending(false);
  };

  const handleEmail = () => {
    if (!form.name.trim() || !form.message.trim()) {
      toast.error(
        t({
          en: "Please enter your name and message first.",
          ka: "გთხოვთ შეავსოთ სახელი და შეტყობინება.",
        }),
      );
      return;
    }
    const subject = encodeURIComponent(`Inquiry from ${form.name} - MM Travel Georgia`);
    const body = encodeURIComponent(buildText());
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="pt-24 md:pt-28 pb-16">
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
        <p className="eyebrow mb-3">{t(T.nav.contact)}</p>
        <h1 className="font-serif text-3xl md:text-5xl text-foreground leading-tight">{t(T.contact.title)}</h1>
        <p className="mt-3 text-muted-foreground max-w-xl">{t(T.contact.subtitle)}</p>

        <div className="mt-10 md:mt-14 grid md:grid-cols-2 gap-10 md:gap-14">
          <div className="space-y-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold/20">
              <TourImage
                src={destinationImages.contact}
                alt={t({ en: "Welcome to Georgia", ka: "კეთილი იყოს თქვენი მობრძანება საქართველოში" })}
                className="h-full w-full object-cover"
                loading="lazy"
                width={836}
                height={627}
              />
            </div>
            <div className="flex items-start gap-4">
              <MapPin className="text-gold shrink-0 mt-1" size={20} />
              <div>
                <p className="font-serif text-xl text-foreground">{t(T.contact.address)}</p>
                <p className="text-muted-foreground text-sm mt-1">{siteConfig.name}</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Clock className="text-gold shrink-0 mt-1" size={20} />
              <p className="text-foreground/85">{t(T.contact.hours)}</p>
            </div>
            <div className="flex items-start gap-4">
              <Phone className="text-gold shrink-0 mt-1" size={20} />
              <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="text-foreground hover:text-gold font-serif text-xl">
                {siteConfig.phone}
              </a>
            </div>
            <div className="flex items-start gap-4">
              <Mail className="text-gold shrink-0 mt-1" size={20} />
              <a href={`mailto:${siteConfig.email}`} className="text-foreground hover:text-gold break-words">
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

          <form onSubmit={handleSubmit} className="bg-card border border-border rounded-2xl p-6 sm:p-8 space-y-5 shadow-sm h-fit">
            <p className="eyebrow">{t(T.contact.sendMessage)}</p>
            <div>
              <label className="text-xs font-medium uppercase tracking-[0.16em] text-foreground/80">
                {t(T.booking.name)}
              </label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-2 w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground text-sm focus:outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="text-xs font-medium uppercase tracking-[0.16em] text-foreground/80">
                {t(T.booking.email)}{" "}
                <span className="normal-case tracking-normal text-muted-foreground font-normal">
                  ({t({ en: "optional", ka: "არასავალდებულო" })})
                </span>
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="mt-2 w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground text-sm focus:outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="text-xs font-medium uppercase tracking-[0.16em] text-foreground/80">
                {t(T.contact.yourMessage)}
              </label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="mt-2 w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground text-sm focus:outline-none focus:border-gold resize-none"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-3 pt-1">
              <button type="submit" disabled={sending} className="btn-gold w-full">
                <MessageCircle size={15} />
                {t({ en: "Send via WhatsApp", ka: "WhatsApp-ით გაგზავნა" })}
              </button>
              <button
                type="button"
                onClick={handleEmail}
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-foreground/25 bg-background px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-foreground transition-colors hover:border-gold hover:text-gold"
              >
                <Mail size={15} />
                {t({ en: "Send via Email", ka: "ელფოსტით გაგზავნა" })}
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="mt-14">
        <B2BPartnerBlock />
      </div>
    </div>
  );
};

export default Contact;
