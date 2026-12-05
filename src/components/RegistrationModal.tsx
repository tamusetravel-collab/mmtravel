import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { X, Share2, Link as LinkIcon, Facebook, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { useLang } from "@/i18n/LanguageProvider";
import { translations as T } from "@/i18n/translations";
import { siteConfig } from "@/data/tours";
import { supabase } from "@/integrations/supabase/client";

interface RegistrationModalProps {
  open: boolean;
  onClose: () => void;
}

export const RegistrationModal = ({ open, onClose }: RegistrationModalProps) => {
  const { lang, t } = useLang();
  const [form, setForm] = useState({ full_name: "", phone: "", tour: "" });
  const [sending, setSending] = useState(false);
  const [confirmation, setConfirmation] = useState<{ name: string; tour: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const shareUrl = useMemo(() => {
    const base = `${window.location.origin}${window.location.pathname}`;
    const url = new URL(base);
    url.searchParams.set("register", "true");
    if (confirmation?.tour) {
      url.searchParams.set("tour", confirmation.tour);
    }
    return url.toString();
  }, [confirmation]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast.success(t(T.registration.linkCopied));
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error(t(T.registration.error));
    }
  };

  useEffect(() => {
    if (open) {
      setForm({ full_name: "", phone: "", tour: "" });
      setConfirmation(null);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.full_name.trim() || !form.phone.trim() || !form.tour.trim()) {
      toast.error(t(T.registration.required));
      return;
    }
    setSending(true);

    const { error } = await supabase.from("registrations").insert({
      full_name: form.full_name.trim(),
      phone: form.phone.trim(),
      tour: form.tour.trim(),
      language: lang,
    });

    setSending(false);

    if (error) {
      toast.error(t(T.registration.error));
      return;
    }

    setConfirmation({ name: form.full_name.trim(), tour: form.tour.trim() });
    setForm({ full_name: "", phone: "", tour: "" });
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-card border border-gold/25 rounded-sm shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-gold transition-colors"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <div className="p-8">
          <p className="eyebrow mb-3">{t(T.nav.register)}</p>
          <h2 className="font-serif text-2xl md:text-3xl text-ivory leading-tight">
            {t(T.registration.title)}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">{t(T.registration.subtitle)}</p>

          {confirmation ? (
            <div className="mt-6 space-y-5">
              <p className="text-ivory text-base leading-relaxed">
                {t(T.registration.thankYouPrefix)}
                <span className="text-gold font-medium">{confirmation.name}</span>
                {t(T.registration.thankYouMiddle)}
                <span className="text-gold font-medium">"{confirmation.tour}"</span>
                {t(T.registration.thankYouSuffix)}
              </p>

              <div className="bg-background/50 border border-gold/10 rounded-sm p-4 space-y-3">
                <p className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  <Share2 size={13} />
                  {t(T.registration.shareTitle)}
                </p>
                <div className="flex items-center gap-2">
                  <input
                    readOnly
                    value={shareUrl}
                    className="flex-1 min-w-0 bg-background border border-gold/20 rounded-sm px-3 py-2 text-xs text-ivory truncate focus:outline-none"
                    onClick={(e) => (e.target as HTMLInputElement).select()}
                  />
                  <button
                    type="button"
                    onClick={copyLink}
                    className="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 text-[11px] uppercase tracking-[0.15em] font-medium text-gold border border-gold/30 rounded-sm hover:bg-gold/10 transition-colors"
                  >
                    <LinkIcon size={13} />
                    {copied ? t(T.registration.linkCopied) : t(T.registration.copyLink)}
                  </button>
                </div>
                <div className="flex gap-2">
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 text-xs font-medium bg-[#25D366]/15 text-[#25D366] rounded-sm hover:bg-[#25D366]/20 transition-colors"
                  >
                    <MessageCircle size={14} /> {t(T.registration.shareOnWhatsApp)}
                  </a>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 text-xs font-medium bg-[#1877F2]/15 text-[#1877F2] rounded-sm hover:bg-[#1877F2]/20 transition-colors"
                  >
                    <Facebook size={14} /> {t(T.registration.shareOnFacebook)}
                  </a>
                </div>
              </div>

              <button type="button" onClick={onClose} className="btn-gold w-full">
                {t(T.registration.close)}
              </button>
              <p className="text-[11px] text-center text-muted-foreground pt-2 border-t border-gold/10">
                {siteConfig.phone} · WhatsApp
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {t(T.registration.name)} *
                </label>
                <input
                  required
                  value={form.full_name}
                  onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                  placeholder={t(T.registration.namePlaceholder)}
                  maxLength={100}
                  className="mt-2 w-full bg-background border border-gold/20 rounded-sm px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold"
                />
              </div>

              <div>
                <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {t(T.registration.phone)} *
                </label>
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder={t(T.registration.phonePlaceholder)}
                  maxLength={30}
                  className="mt-2 w-full bg-background border border-gold/20 rounded-sm px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold"
                />
              </div>

              <div>
                <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {t(T.registration.tour)} *
                </label>
                <input
                  required
                  type="text"
                  value={form.tour}
                  onChange={(e) => setForm({ ...form, tour: e.target.value })}
                  placeholder={t(T.registration.tourPlaceholder)}
                  maxLength={120}
                  className="mt-2 w-full bg-background border border-gold/20 rounded-sm px-4 py-3 text-ivory text-sm focus:outline-none focus:border-gold"
                />
              </div>

              <button type="submit" disabled={sending} className="btn-gold w-full">
                {sending ? t(T.registration.submitting) : t(T.registration.submit)}
              </button>

              <p className="text-[11px] text-center text-muted-foreground pt-2 border-t border-gold/10">
                {siteConfig.phone} · WhatsApp
              </p>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};

/**
 * Global registration modal driven by URL params.
 * Opens automatically when `?register=true` is present.
 */
export const RegistrationModalController = () => {
  const [params, setParams] = useSearchParams();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (params.get("register") === "true") {
      setOpen(true);
    }
    // Listen for programmatic opens
    const onOpen = () => {
      setOpen(true);
    };
    window.addEventListener("open-registration", onOpen);
    return () => window.removeEventListener("open-registration", onOpen);
  }, [params]);

  const handleClose = () => {
    setOpen(false);
    if (params.get("register")) {
      const next = new URLSearchParams(params);
      next.delete("register");
      next.delete("tour");
      setParams(next, { replace: true });
    }
  };

  return <RegistrationModal open={open} onClose={handleClose} />;
};

export const openRegistration = (tour?: string) => {
  window.dispatchEvent(new CustomEvent("open-registration", { detail: { tour } }));
};
