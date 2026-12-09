import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { X, Send, RotateCcw } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { translations as T } from "@/i18n/translations";
import { toast } from "sonner";
import { legacyTourSlugs, siteConfig, tours, type Tour } from "@/data/tours";
import { localizeTour } from "@/data/toursKa";
import { getTourMeta, parseTourContent } from "@/data/tourMeta";
import { getPricingTable } from "@/data/pricing";
import { formatTourCardPrice } from "@/lib/formatPrice";

const OFFICIAL_CONTACTS = {
  name: siteConfig.name,
  phone: siteConfig.phone,
  email: siteConfig.email,
  whatsapp: siteConfig.whatsapp,
  instagram: "https://www.instagram.com/mmtravelgeorgia/",
  facebook: siteConfig.facebook,
};

const VALID_TOUR_SLUGS = new Set([
  ...tours.map((tour) => tour.slug),
  ...Object.keys(legacyTourSlugs),
]);

const VALID_STATIC_PATHS = new Set([
  "/",
  "/tours",
  "/adventures",
  "/adventures/trekking",
  "/adventures/ski-tour",
  "/adventures/mountain-expeditions",
  "/adventures/overland-tours",
  "/adventures/rafting",
  "/adventures/canyoning",
  "/adventures/speleology",
  "/adventures/cultural-wine-tours",
  "/about",
  "/contact",
  "/book",
  "/checklist",
  "/meridian",
  "/blog",
]);

const buildPriceNotes = (tour: Tour, lang: "en" | "ka"): string[] => {
  if (tour.priceNote) return tour.priceNote[lang];
  if (tour.groupPriceLines) return tour.groupPriceLines[lang];
  if (tour.pricingTiers?.length) {
    return tour.pricingTiers.map((tier) => {
      const size =
        tier.minParticipants === tier.maxParticipants
          ? `${tier.minParticipants}`
          : `${tier.minParticipants}-${tier.maxParticipants}`;
      return lang === "ka"
        ? `${size} ადამიანი: $${tier.perPersonUsd} / ადამიანი`
        : `${size} people: $${tier.perPersonUsd} / person`;
    });
  }
  const table = getPricingTable(tour.slug);
  if (table?.length) {
    const first = table[0];
    const last = table[table.length - 1];
    return lang === "ka"
      ? [
          `${first.participants} ადამიანი: $${first.perPersonUsd} / ადამიანი`,
          `${last.participants} ადამიანი: $${last.perPersonUsd} / ადამიანი (ჯგუფის ფასების კალკულატორი ტურის გვერდზეა)`,
        ]
      : [
          `${first.participants} people: $${first.perPersonUsd} / person`,
          `${last.participants} people: $${last.perPersonUsd} / person (full group calculator on tour page)`,
        ];
  }
  return [];
};

const tourSummaries = tours.map((tour) => {
  const ka = localizeTour(tour, "ka");
  const meta = getTourMeta(tour.slug);
  const parsedEn = parseTourContent(tour, "en");
  const priceText =
    tour.priceLabel?.en ?? formatTourCardPrice(tour.price, tour.currency || "USD", "en", "On request");
  const priceTextKa =
    tour.priceLabel?.ka ?? formatTourCardPrice(tour.price, tour.currency || "USD", "ka", "მოთხოვნით");
  const priceNote = buildPriceNotes(tour, "en");
  const priceNoteKa = buildPriceNotes(tour, "ka");
  const compactFacts = [
    ka.title && ka.title !== tour.title ? `KA: ${ka.title}` : "",
    meta.regions.length ? `Regions: ${meta.regions.join(", ")}` : "",
    meta.categories.length ? `Categories: ${meta.categories.join(", ")}` : "",
    `Price: ${priceText}`,
    priceNote.length ? priceNote.join("; ") : "",
    tour.excerpt || ka.excerpt || "",
  ]
    .filter(Boolean)
    .join(" | ");

  return {
    slug: tour.slug,
    title: tour.title,
    titleKa: ka.title,
    excerpt: compactFacts.slice(0, 340),
    excerptKa: (ka.excerpt || ka.overview.slice(0, 180)).replace(/\s+/g, " ").trim(),
    duration: tour.duration || "",
    durationKa: ka.duration || "",
    priceText,
    priceTextKa,
    priceNote,
    priceNoteKa,
    regions: meta.regions,
    categories: meta.categories,
    difficulty: meta.difficulty,
    seasons: meta.seasons,
    startEnd: meta.startEnd,
    groupSize: meta.groupSize,
    includes: parsedEn.includes.slice(0, 6),
    excludes: parsedEn.excludes.slice(0, 4),
    tripTypes: tour.tripTypes,
  };
});

type Msg = { role: "user" | "assistant"; content: string; isWelcome?: boolean };

const QUICK_PROMPTS = {
  en: [
    "Help me choose a tour",
    "Trekking & 4x4 overland tours",
    "Instagram, Facebook & booking",
  ],
  ka: [
    "ტურის არჩევაში დამეხმარე",
    "ტრეკინგი და 4x4 ტურები",
    "Instagram, Facebook და ჯავშნა",
  ],
} as const;

const buildFallbackMessage = (lang: "en" | "ka") =>
  lang === "ka"
    ? `ბოდიში, ასისტენტი დროებით მიუწვდომელია. შეგიძლიათ დაათვალიეროთ [ყველა ტური](/tours), გაგზავნოთ მოთხოვნა [ჯავშნის გვერდზე](/book) ან პირდაპირ მოგვწეროთ:\n- [WhatsApp (${OFFICIAL_CONTACTS.phone})](${OFFICIAL_CONTACTS.whatsapp})\n- [Instagram (@mmtravelgeorgia)](${OFFICIAL_CONTACTS.instagram})\n- [Facebook (Mtani Maghalni)](${OFFICIAL_CONTACTS.facebook})`
    : `Sorry, the assistant is temporarily unavailable. You can browse [all tours](/tours), send an inquiry on our [booking page](/book), or reach us directly:\n- [WhatsApp (${OFFICIAL_CONTACTS.phone})](${OFFICIAL_CONTACTS.whatsapp})\n- [Instagram (@mmtravelgeorgia)](${OFFICIAL_CONTACTS.instagram})\n- [Facebook (Mtani Maghalni)](${OFFICIAL_CONTACTS.facebook})`;

const sanitizeInternalHref = (href: string): string => {
  const [rawPath, query] = href.split("?");
  const cleanPath = rawPath.replace(/\/+$/, "") || "/";
  if (cleanPath.startsWith("/tours/")) {
    const slug = cleanPath.slice("/tours/".length);
    if (VALID_TOUR_SLUGS.has(slug)) return query ? `${cleanPath}?${query}` : cleanPath;
    return "/tours";
  }
  if (cleanPath.startsWith("/blog/") || VALID_STATIC_PATHS.has(cleanPath)) {
    return query ? `${cleanPath}?${query}` : cleanPath;
  }
  return "/tours";
};

const LINK_OR_BOLD_REGEX =
  /(\[([^\]]+)\]\(((?:https?:\/\/[^\s)]+|\/[^\s)]+))\)|\*\*([^*]+)\*\*|(https?:\/\/[^\s<>()]+))/g;

const renderInlineFormatted = (
  text: string,
  isUser: boolean,
  onInternalNavigate: () => void,
) => {
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  const regex = new RegExp(LINK_OR_BOLD_REGEX.source, "g");
  const linkClass = isUser
    ? "underline underline-offset-2 font-medium text-primary-foreground hover:opacity-80"
    : "underline decoration-gold/70 underline-offset-2 font-medium text-gold hover:opacity-80";

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(<Fragment key={`t-${lastIndex}`}>{text.slice(lastIndex, match.index)}</Fragment>);
    }

    const [, , mdLabel, mdHref, boldText, bareUrl] = match;

    if (mdLabel && mdHref) {
      if (mdHref.startsWith("/") && !mdHref.startsWith("//")) {
        const safePath = sanitizeInternalHref(mdHref);
        nodes.push(
          <Link
            key={`l-${match.index}`}
            to={safePath}
            onClick={onInternalNavigate}
            className={linkClass}
          >
            {mdLabel}
          </Link>,
        );
      } else if (/^https?:\/\//i.test(mdHref)) {
        nodes.push(
          <a
            key={`a-${match.index}`}
            href={mdHref}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            {mdLabel}
          </a>,
        );
      } else {
        nodes.push(<Fragment key={`p-${match.index}`}>{mdLabel}</Fragment>);
      }
    } else if (boldText) {
      nodes.push(
        <strong key={`b-${match.index}`} className="font-semibold">
          {boldText}
        </strong>,
      );
    } else if (bareUrl) {
      const cleanUrl = bareUrl.replace(/[.,;:!?]+$/, "");
      const trailing = bareUrl.slice(cleanUrl.length);
      nodes.push(
        <Fragment key={`u-${match.index}`}>
          <a
            href={cleanUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${linkClass} break-all`}
          >
            {cleanUrl}
          </a>
          {trailing}
        </Fragment>,
      );
    }

    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(<Fragment key={`t-${lastIndex}`}>{text.slice(lastIndex)}</Fragment>);
  }

  return nodes;
};

export const ConciergeChat = () => {
  const { lang, t } = useLang();
  const location = useLocation();
  const meridian = location.pathname === "/meridian";
  const [open, setOpen] = useState(false);
  const [bubbleDismissed, setBubbleDismissed] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return sessionStorage.getItem("mmtravel-tamari-bubble-closed") === "1";
    } catch {
      return false;
    }
  });

  const dismissBubble = () => {
    setBubbleDismissed(true);
    try {
      sessionStorage.setItem("mmtravel-tamari-bubble-closed", "1");
    } catch {
      /* ignore */
    }
  };
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const welcomeText = t(T.chat.welcome);
  const hasUserMessages = useMemo(() => messages.some((m) => m.role === "user"), [messages]);

  // Initialize welcome message when opened
  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{ role: "assistant", content: welcomeText, isWelcome: true }]);
    }
  }, [open, messages.length, welcomeText]);

  // Keep the welcome message synchronized when the user switches site language
  useEffect(() => {
    setMessages((prev) =>
      prev.map((m) => (m.isWelcome ? { ...m, content: welcomeText } : m)),
    );
  }, [welcomeText]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  const handleReset = () => {
    if (loading) return;
    setMessages([{ role: "assistant", content: welcomeText, isWelcome: true }]);
    setInput("");
  };

  const handleInternalNavigate = () => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setOpen(false);
    }
  };

  const sendMessage = async (overrideText?: string) => {
    const text = (overrideText ?? input).trim();
    if (!text || loading) return;
    if (!overrideText) setInput("");

    const baseMessages =
      messages.length === 0
        ? [{ role: "assistant" as const, content: welcomeText, isWelcome: true }]
        : messages;
    const next: Msg[] = [...baseMessages, { role: "user", content: text }];
    setMessages(next);
    setLoading(true);

    // Send only actual conversation turns (exclude the synthetic welcome greeting so language switching is never biased)
    const apiMessages = next
      .filter((m) => !m.isWelcome && m.content.trim().length > 0)
      .slice(-16)
      .map(({ role, content }) => ({ role, content }));

    let assistantAdded = false;
    let assistantText = "";

    try {
      const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ai-concierge`;
      const resp = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({
          messages: apiMessages,
          lang,
          currentPath: location.pathname,
          tours: tourSummaries,
          contacts: OFFICIAL_CONTACTS,
        }),
      });

      if (resp.status === 429) {
        toast.error(
          lang === "ka"
            ? "მოთხოვნების ლიმიტი ამოწურულია. სცადეთ ცოტა მოგვიანებით."
            : "Rate limit reached. Please try again shortly.",
        );
        setMessages((prev) => [...prev, { role: "assistant", content: buildFallbackMessage(lang) }]);
        return;
      }
      if (resp.status === 402) {
        toast.error(
          lang === "ka"
            ? "ასისტენტი დროებით შეზღუდულია. მოგვწერეთ WhatsApp-ზე ან Instagram-ზე."
            : "Assistant is temporarily unavailable. Reach us via WhatsApp or Instagram.",
        );
        setMessages((prev) => [...prev, { role: "assistant", content: buildFallbackMessage(lang) }]);
        return;
      }
      if (!resp.ok || !resp.body) throw new Error(`HTTP ${resp.status}`);

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buf = "";

      setMessages((p) => [...p, { role: "assistant", content: "" }]);
      assistantAdded = true;

      const processLine = (rawLine: string): boolean => {
        const line = rawLine.endsWith("\r") ? rawLine.slice(0, -1) : rawLine;
        if (!line.startsWith("data:")) return false;
        const json = line.slice(5).trim();
        if (!json) return false;
        if (json === "[DONE]") return true;
        try {
          const parsed = JSON.parse(json);
          const delta = parsed.choices?.[0]?.delta?.content;
          if (typeof delta === "string" && delta.length > 0) {
            assistantText += delta;
            setMessages((p) =>
              p.map((m, i) => (i === p.length - 1 ? { ...m, content: assistantText } : m)),
            );
          }
        } catch {
          // Ignore malformed/partial SSE frame cleanly without stalling the stream
        }
        return false;
      };

      let done = false;
      while (!done) {
        const { done: streamDone, value } = await reader.read();
        if (streamDone) break;
        buf += decoder.decode(value, { stream: true });
        let newlineIdx: number;
        while ((newlineIdx = buf.indexOf("\n")) !== -1) {
          const line = buf.slice(0, newlineIdx);
          buf = buf.slice(newlineIdx + 1);
          if (processLine(line)) {
            done = true;
            break;
          }
        }
      }

      if (!done && buf.trim().length > 0) {
        processLine(buf);
      }

      if (!assistantText.trim()) {
        setMessages((p) =>
          p.map((m, i) =>
            i === p.length - 1 ? { ...m, content: buildFallbackMessage(lang) } : m,
          ),
        );
      }
    } catch (e) {
      console.error(e);
      toast.error(
        lang === "ka" ? "მოხდა შეცდომა. სცადეთ თავიდან." : "Something went wrong. Please try again.",
      );
      if (assistantAdded && !assistantText.trim()) {
        setMessages((p) =>
          p.map((m, i) =>
            i === p.length - 1 ? { ...m, content: buildFallbackMessage(lang) } : m,
          ),
        );
      } else if (!assistantAdded) {
        setMessages((p) => [...p, { role: "assistant", content: buildFallbackMessage(lang) }]);
      }
    } finally {
      setLoading(false);
    }
  };

  const tamariName = lang === "ka" ? "თამარი" : "Tamari";
  const tamariRole = lang === "ka" ? "AI გიდი" : "AI Guide";
  const tamariQuestion =
    lang === "ka" ? "დაგეხმარო ტურის შერჩევაში?" : "Need help choosing a trip?";

  return (
    <>
      {/* Floating Tamari Avatar Launcher + Question Bubble */}
      <div
        className={`no-print fixed bottom-20 right-4 md:bottom-6 md:right-6 z-40 flex items-end gap-3 transition-all duration-300 ${
          open ? "scale-0 opacity-0 pointer-events-none" : "scale-100 opacity-100"
        }`}
      >
        {!bubbleDismissed && (
          <div className="relative hidden md:flex flex-col max-w-[240px] rounded-2xl rounded-br-sm border border-gold/30 bg-card/95 px-4 py-3 shadow-xl backdrop-blur-md">
            <button
              type="button"
              onClick={dismissBubble}
              aria-label={lang === "ka" ? "დახურვა" : "Dismiss"}
              className="absolute -top-2 -left-2 flex h-5 w-5 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-xs hover:border-gold hover:text-gold transition-colors"
            >
              <X size={11} />
            </button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="text-left group"
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-gold">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                {tamariName} · {tamariRole}
              </span>
              <p className="mt-0.5 text-xs font-medium leading-snug text-foreground group-hover:text-gold transition-colors">
                {tamariQuestion}
              </p>
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`${tamariName} - ${tamariQuestion}`}
          className="group relative flex flex-col items-center focus:outline-none"
        >
          <span
            className="relative block h-14 w-14 md:h-16 md:w-16 overflow-hidden rounded-full border-2 border-gold bg-secondary transition-transform duration-300 group-hover:scale-105"
            style={{ boxShadow: "var(--shadow-gold)" }}
          >
            <img
              src="/images/general/tamari-avatar.webp"
              alt={tamariName}
              width={64}
              height={64}
              className="h-full w-full object-cover"
            />
          </span>
          <span className="absolute right-0.5 bottom-5 md:bottom-5 h-3.5 w-3.5 rounded-full border-2 border-background bg-emerald-500" />
          <span className="mt-1 rounded-full border border-gold/35 bg-card/95 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-foreground shadow-sm backdrop-blur-sm">
            {tamariName}
          </span>
        </button>
      </div>

      <div
        className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[min(calc(100vw-32px),410px)] h-[min(80vh,630px)] rounded-2xl bg-card border border-gold/25 shadow-2xl flex flex-col overflow-hidden transition-all origin-bottom-right ${
          open ? "scale-100 opacity-100" : "scale-0 opacity-0 pointer-events-none"
        }`}
        style={{ boxShadow: "var(--shadow-luxe)" }}
      >
        <div className="px-4 py-3.5 border-b border-border flex items-center justify-between bg-secondary">
          <div className="flex items-center gap-3">
            <span className="relative block h-10 w-10 shrink-0 overflow-hidden rounded-full border border-gold/60 bg-background">
              <img
                src="/images/general/tamari-avatar.webp"
                alt={tamariName}
                width={40}
                height={40}
                className="h-full w-full object-cover"
              />
              <span className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-secondary bg-emerald-500" />
            </span>
            <div>
              <p className="font-serif text-lg text-foreground leading-none">
                {tamariName} · {t(T.chat.title)}
              </p>
              <p className="text-[10px] tracking-[0.2em] uppercase text-gold mt-1">
                {t(T.chat.subtitle)}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            {hasUserMessages && (
              <Button
                variant="ghost"
                size="icon"
                onClick={handleReset}
                disabled={loading}
                className="h-9 w-9 shrink-0 text-foreground/60 hover:text-gold"
                aria-label={lang === "ka" ? "ახალი ჩატი" : "New chat"}
                title={lang === "ka" ? "ახალი ჩატი" : "New chat"}
              >
                <RotateCcw size={15} />
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setOpen(false)}
              className="h-10 w-10 shrink-0 text-foreground/60 hover:text-gold"
              aria-label={lang === "ka" ? "დახურვა" : "Close"}
            >
              <X size={18} />
            </Button>
          </div>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-5 space-y-3">
          {messages.map((m, i) => {
            const isUser = m.role === "user";
            return (
              <div key={i} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[88%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap break-words ${
                    isUser
                      ? "bg-gold text-primary-foreground rounded-br-sm"
                      : "bg-muted text-foreground rounded-bl-sm border border-border"
                  }`}
                >
                  {m.content
                    ? renderInlineFormatted(m.content, isUser, handleInternalNavigate)
                    : loading && i === messages.length - 1
                      ? "…"
                      : ""}
                </div>
              </div>
            );
          })}

          {!hasUserMessages && !loading && (
            <div className="flex flex-wrap gap-2 pt-1">
              {QUICK_PROMPTS[lang].map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="text-left text-xs px-3 py-1.5 rounded-full border border-gold/30 bg-background/80 text-foreground/85 hover:border-gold hover:text-gold transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="p-3 border-t border-border bg-card flex items-center gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
              }
            }}
            placeholder={t(T.chat.placeholder)}
            className="min-w-0 flex-1 bg-background border border-border focus:border-gold/60 outline-none rounded-full px-4 py-2 text-base text-foreground placeholder:text-muted-foreground"
            disabled={loading}
          />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => sendMessage()}
            disabled={loading || !input.trim()}
            className="h-11 w-11 shrink-0 rounded-full grid place-items-center disabled:opacity-40"
            style={{ background: "var(--gradient-gold)" }}
            aria-label={lang === "ka" ? "გაგზავნა" : "Send"}
          >
            <Send size={15} className="text-primary-foreground" />
          </Button>
        </div>
      </div>
    </>
  );
};
